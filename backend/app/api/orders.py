from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, or_
from sqlalchemy.orm import selectinload
from typing import List, Optional
import random
import hashlib
from datetime import datetime
from app.core.database import get_db
from app.api.auth import get_current_business
from app.models.business import Business
from app.models.order import Order, Inspection, Invoice, Settlement
from app.schemas.order import OrderResponse

router = APIRouter(prefix="/orders", tags=["Orders & Custody Transfer"])

@router.get("", response_model=List[OrderResponse])
async def list_orders(
    role: str = Query("all", description="'all', 'buyer', 'seller'"),
    business: Business = Depends(get_current_business),
    db: AsyncSession = Depends(get_db)
):
    query = (
        select(Order)
        .options(
            selectinload(Order.inspection),
            selectinload(Order.invoice),
            selectinload(Order.settlement),
            selectinload(Order.buyer_business),
            selectinload(Order.seller_business)
        )
    )

    if role == "buyer":
        query = query.where(Order.buyer_business_id == business.id)
    elif role == "seller":
        query = query.where(Order.seller_business_id == business.id)
    else:
        query = query.where(or_(Order.buyer_business_id == business.id, Order.seller_business_id == business.id))

    query = query.order_by(Order.created_at.desc())
    result = await db.execute(query)
    orders = result.scalars().all()

    out = []
    for o in orders:
        resp = OrderResponse.from_orm(o)
        if o.buyer_business:
            resp.buyer_business_name = o.buyer_business.legal_name
        if o.seller_business:
            resp.seller_business_name = o.seller_business.legal_name
        out.append(resp)
    return out

@router.get("/{id}", response_model=OrderResponse)
async def get_order_detail(id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Order)
        .options(
            selectinload(Order.inspection),
            selectinload(Order.invoice),
            selectinload(Order.settlement),
            selectinload(Order.buyer_business),
            selectinload(Order.seller_business)
        )
        .where(Order.id == id)
    )
    order = result.scalars().first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    resp = OrderResponse.from_orm(order)
    if order.buyer_business:
        resp.buyer_business_name = order.buyer_business.legal_name
    if order.seller_business:
        resp.seller_business_name = order.seller_business.legal_name
    return resp

@router.get("/passport/{lookup_key}")
async def get_passport_by_key(lookup_key: str, db: AsyncSession = Depends(get_db)):
    """Public passport audit verification by Batch ID, Hash, or PO Code."""
    result = await db.execute(
        select(Order)
        .options(
            selectinload(Order.inspection),
            selectinload(Order.buyer_business),
            selectinload(Order.seller_business)
        )
        .where(
            or_(
                Order.digital_batch_id == lookup_key,
                Order.chain_of_custody_hash == lookup_key,
                Order.order_code == lookup_key
            )
        )
    )
    order = result.scalars().first()
    if not order:
        raise HTTPException(status_code=404, detail="Material Passport record not found for specified key.")

    return {
        "verified": True,
        "batch_id": order.digital_batch_id,
        "order_code": order.order_code,
        "material_title": order.material_title,
        "chain_of_custody_hash": order.chain_of_custody_hash,
        "generator_business": order.seller_business.legal_name if order.seller_business else "Certified Industrial Generator",
        "processor_business": order.buyer_business.legal_name if order.buyer_business else "Accredited Processor",
        "net_weight_mt": order.final_quantity_mt,
        "co2_abatement_mt": order.co2_reduction_mt,
        "custody_state": order.status,
        "escrow_custody": order.escrow_status,
        "timestamp": order.created_at.isoformat(),
        "inspection": {
            "agency": order.inspection.inspector_agency if order.inspection else "Bureau Veritas Quality Services",
            "weighbridge_ticket_id": order.inspection.weighbridge_ticket_id if order.inspection else "Pending Unloading Tare",
            "verified_purity": f"{order.inspection.verified_purity_percentage}%" if order.inspection else "Assay Pending",
            "passed": order.inspection.passed if order.inspection else False
        } if order.inspection else None
    }

@router.post("/{id}/inspection")
async def record_inspection(
    id: str,
    weighbridge_ticket_id: str,
    gross_weight_mt: float,
    tare_weight_mt: float,
    verified_purity_percentage: float,
    verified_moisture_percentage: float,
    notes: Optional[str] = None,
    business: Business = Depends(get_current_business),
    db: AsyncSession = Depends(get_db)
):
    order_res = await db.execute(select(Order).where(Order.id == id))
    order = order_res.scalars().first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    # Multi-tenant security check: Only buyer or seller can record/submit inspection
    if business.id != order.seller_business_id and business.id != order.buyer_business_id:
        raise HTTPException(status_code=403, detail="Access Denied: Business is not authorized to record inspection for this order.")

    net_weight = round(gross_weight_mt - tare_weight_mt, 3)

    insp = Inspection(
        order_id=order.id,
        inspector_agency="Bureau Veritas Industrial Quality Services",
        weighbridge_ticket_id=weighbridge_ticket_id,
        gross_weight_mt=gross_weight_mt,
        tare_weight_mt=tare_weight_mt,
        net_weight_mt=net_weight,
        verified_purity_percentage=verified_purity_percentage,
        verified_moisture_percentage=verified_moisture_percentage,
        passed=True,
        notes=notes
    )
    db.add(insp)
    
    order.status = "inspection_passed"
    
    # Update cryptographic chain of custody hash with inspection milestone
    updated_raw = f"{order.chain_of_custody_hash}|INSPECTION:{weighbridge_ticket_id}|NET_MT:{net_weight}|PURITY:{verified_purity_percentage}"
    order.chain_of_custody_hash = "0x" + hashlib.sha256(updated_raw.encode("utf-8")).hexdigest()

    await db.commit()
    await db.refresh(insp)
    return {"status": "success", "inspection_id": insp.id, "net_weight_mt": net_weight, "updated_hash": order.chain_of_custody_hash}

@router.post("/{id}/dispatch")
async def dispatch_order(
    id: str,
    carrier_name: str = "Industrial Logistics Multimodal Transport",
    tracking_reference: str = "TRK-2026-R3-88",
    business: Business = Depends(get_current_business),
    db: AsyncSession = Depends(get_db)
):
    order_res = await db.execute(select(Order).where(Order.id == id))
    order = order_res.scalars().first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    # Multi-tenant security check: Only the seller can dispatch the material
    if business.id != order.seller_business_id:
        raise HTTPException(status_code=403, detail="Access Denied: Only the seller business can dispatch order shipments.")

    order.status = "in_transit"
    await db.commit()
    return {"status": "success", "order_status": order.status, "carrier": carrier_name, "tracking": tracking_reference}

@router.post("/{id}/complete")
async def confirm_delivery_and_settle(
    id: str,
    business: Business = Depends(get_current_business),
    db: AsyncSession = Depends(get_db)
):
    order_res = await db.execute(
        select(Order)
        .options(selectinload(Order.buyer_business), selectinload(Order.seller_business))
        .where(Order.id == id)
    )
    order = order_res.scalars().first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    # Multi-tenant security check: Only the buyer who received the goods can confirm receipt
    if business.id != order.buyer_business_id:
        raise HTTPException(status_code=403, detail="Access Denied: Only the receiving buyer business can confirm delivery and authorize escrow settlement.")

    order.status = "delivered"
    order.escrow_status = "released_to_seller"

    # Create Tax Invoice
    inv_num = f"INV-2026-{random.randint(10000, 99999)}"
    invoice = Invoice(
        invoice_number=inv_num,
        order_id=order.id,
        seller_tax_id=order.seller_business.tax_id or "GSTIN-IND-27AAACR3309B1Z2",
        buyer_tax_id=order.buyer_business.tax_id or "GSTIN-IND-06AAACR8821C1Z4",
        net_amount=order.subtotal_amount,
        tax_rate_percent=18.0,
        tax_amount=order.tax_amount,
        gross_total=order.total_amount,
        currency=order.currency,
        is_paid=True
    )
    db.add(invoice)

    # Create Settlement Record
    payout = round(order.subtotal_amount - order.platform_fee, 2)
    settlement = Settlement(
        settlement_reference=f"SETTLE-{random.randint(100000, 999999)}",
        order_id=order.id,
        payout_to_seller=payout,
        commission_deducted=order.platform_fee,
        status="processed"
    )
    db.add(settlement)

    # Update business circular metrics
    order.seller_business.total_surplus_sold_mt += order.final_quantity_mt
    order.buyer_business.total_feedstock_procured_mt += order.final_quantity_mt
    order.seller_business.co2_emissions_avoided_mt += order.co2_reduction_mt
    order.buyer_business.co2_emissions_avoided_mt += order.co2_reduction_mt

    await db.commit()
    return {
        "status": "success",
        "message": "Delivery verified, Escrow funds released to supplier, Tax Invoice generated",
        "order_status": order.status,
        "payout_amount": payout,
        "invoice_number": inv_num
    }
