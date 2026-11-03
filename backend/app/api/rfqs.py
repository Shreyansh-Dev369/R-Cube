from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from typing import List, Optional
import random
import hashlib
from datetime import datetime
from app.core.database import get_db
from app.api.auth import get_current_user, get_current_business
from app.models.user import User
from app.models.business import Business
from app.models.rfq import RFQ, RFQItem, Offer, NegotiationEvent
from app.models.order import Order
from app.schemas.rfq import RFQCreate, RFQResponse, OfferCreate, OfferResponse

router = APIRouter(prefix="/rfqs", tags=["RFQs & Negotiations"])

@router.get("", response_model=List[RFQResponse])
async def list_rfqs(
    filter_mode: str = Query("all", description="'all', 'my_buyer_rfqs', 'supplier_inbox'"),
    business: Business = Depends(get_current_business),
    db: AsyncSession = Depends(get_db)
):
    query = (
        select(RFQ)
        .options(
            selectinload(RFQ.items),
            selectinload(RFQ.offers).selectinload(Offer.negotiation_events),
            selectinload(RFQ.buyer_business)
        )
    )

    if filter_mode == "my_buyer_rfqs":
        query = query.where(RFQ.buyer_business_id == business.id)

    query = query.order_by(RFQ.created_at.desc())
    result = await db.execute(query)
    rfqs = result.scalars().all()

    out = []
    for r in rfqs:
        resp = RFQResponse.from_orm(r)
        if r.buyer_business:
            resp.buyer_business_name = r.buyer_business.legal_name
        
        # Populate offer supplier names
        for off_resp, off_obj in zip(resp.offers, r.offers):
            # Fetch supplier business name if available
            sup_res = await db.execute(select(Business).where(Business.id == off_obj.supplier_business_id))
            sup = sup_res.scalars().first()
            if sup:
                off_resp.supplier_business_name = sup.legal_name
        out.append(resp)
    return out

@router.post("", response_model=RFQResponse)
async def create_rfq(
    req: RFQCreate,
    user: User = Depends(get_current_user),
    business: Business = Depends(get_current_business),
    db: AsyncSession = Depends(get_db)
):
    code_seq = random.randint(1000, 9999)
    rfq_code = f"RFQ-2026-{code_seq}"

    new_rfq = RFQ(
        rfq_code=rfq_code,
        buyer_business_id=business.id,
        created_by_user_id=user.id,
        title=req.title,
        target_delivery_city=req.target_delivery_city,
        target_delivery_country=req.target_delivery_country,
        requested_incoterm=req.requested_incoterm,
        required_by_date=req.required_by_date,
        additional_notes=req.additional_notes,
        status="open"
    )
    db.add(new_rfq)
    await db.flush()

    for item in req.items:
        new_item = RFQItem(
            rfq_id=new_rfq.id,
            listing_id=item.listing_id,
            material_name=item.material_name,
            requested_quantity=item.requested_quantity,
            quantity_unit=item.quantity_unit,
            target_unit_price=item.target_unit_price,
            max_acceptable_moisture=item.max_acceptable_moisture,
            min_acceptable_purity=item.min_acceptable_purity
        )
        db.add(new_item)

    await db.commit()
    await db.refresh(new_rfq)
    return await get_rfq_detail(new_rfq.id, db)

@router.get("/{id}", response_model=RFQResponse)
async def get_rfq_detail(id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(RFQ)
        .options(
            selectinload(RFQ.items),
            selectinload(RFQ.offers).selectinload(Offer.negotiation_events),
            selectinload(RFQ.buyer_business)
        )
        .where(RFQ.id == id)
    )
    rfq = result.scalars().first()
    if not rfq:
        raise HTTPException(status_code=404, detail="RFQ not found")

    resp = RFQResponse.from_orm(rfq)
    if rfq.buyer_business:
        resp.buyer_business_name = rfq.buyer_business.legal_name
    
    for off_resp, off_obj in zip(resp.offers, rfq.offers):
        sup_res = await db.execute(select(Business).where(Business.id == off_obj.supplier_business_id))
        sup = sup_res.scalars().first()
        if sup:
            off_resp.supplier_business_name = sup.legal_name
        for ev_resp, ev_obj in zip(off_resp.negotiation_events, off_obj.negotiation_events):
            snd_res = await db.execute(select(Business).where(Business.id == ev_obj.sender_business_id))
            snd = snd_res.scalars().first()
            if snd:
                ev_resp.sender_business_name = snd.legal_name
    return resp

@router.post("/{rfq_id}/offers", response_model=OfferResponse)
async def submit_offer(
    rfq_id: str,
    req: OfferCreate,
    business: Business = Depends(get_current_business),
    db: AsyncSession = Depends(get_db)
):
    rfq_res = await db.execute(select(RFQ).where(RFQ.id == rfq_id))
    rfq = rfq_res.scalars().first()
    if not rfq:
        raise HTTPException(status_code=404, detail="RFQ not found")

    code_seq = random.randint(1000, 9999)
    offer_code = f"OFF-2026-{code_seq}"

    new_offer = Offer(
        offer_code=offer_code,
        rfq_id=rfq.id,
        supplier_business_id=business.id,
        offered_quantity=req.offered_quantity,
        offered_unit_price=req.offered_unit_price,
        currency=req.currency,
        incoterms=req.incoterms,
        dispatch_lead_days=req.dispatch_lead_days,
        payment_terms=req.payment_terms,
        terms_conditions=req.terms_conditions,
        status="submitted"
    )
    db.add(new_offer)
    
    # Update RFQ status
    rfq.status = "offers_received"
    await db.commit()
    await db.refresh(new_offer)

    resp = OfferResponse.from_orm(new_offer)
    resp.supplier_business_name = business.legal_name
    return resp

@router.post("/offers/{offer_id}/negotiate", response_model=OfferResponse)
async def submit_counteroffer(
    offer_id: str,
    action_type: str, # 'counter_price', 'counter_quantity', 'message', 'accept', 'decline'
    proposed_unit_price: Optional[float] = None,
    proposed_quantity: Optional[float] = None,
    message_content: Optional[str] = None,
    business: Business = Depends(get_current_business),
    db: AsyncSession = Depends(get_db)
):
    offer_res = await db.execute(
        select(Offer)
        .options(selectinload(Offer.negotiation_events), selectinload(Offer.rfq))
        .where(Offer.id == offer_id)
    )
    offer = offer_res.scalars().first()
    if not offer:
        raise HTTPException(status_code=404, detail="Offer not found")

    # Multi-tenant security check: Only buyer or supplier can negotiate
    if business.id != offer.rfq.buyer_business_id and business.id != offer.supplier_business_id:
        raise HTTPException(status_code=403, detail="Access Denied: Business is not party to this commercial negotiation.")

    # Record negotiation step
    event = NegotiationEvent(
        offer_id=offer.id,
        sender_business_id=business.id,
        action_type=action_type,
        proposed_unit_price=proposed_unit_price,
        proposed_quantity=proposed_quantity,
        message_content=message_content
    )
    db.add(event)

    if action_type == "counter_price" and proposed_unit_price is not None:
        offer.offered_unit_price = proposed_unit_price
        offer.status = "counter_buyer" if business.id != offer.supplier_business_id else "counter_supplier"
    elif action_type == "counter_quantity" and proposed_quantity is not None:
        offer.offered_quantity = proposed_quantity
    elif action_type == "decline":
        offer.status = "rejected"
    elif action_type == "accept":
        offer.status = "agreed"

    await db.commit()
    await db.refresh(offer)

    resp = OfferResponse.from_orm(offer)
    return resp

@router.post("/offers/{offer_id}/accept-and-create-order")
async def accept_offer_create_order(
    offer_id: str,
    business: Business = Depends(get_current_business),
    db: AsyncSession = Depends(get_db)
):
    offer_res = await db.execute(
        select(Offer)
        .options(selectinload(Offer.rfq))
        .where(Offer.id == offer_id)
    )
    offer = offer_res.scalars().first()
    if not offer:
        raise HTTPException(status_code=404, detail="Offer not found")

    # Multi-tenant security check: Only the buyer can accept the offer and create the purchase order
    if business.id != offer.rfq.buyer_business_id:
        raise HTTPException(status_code=403, detail="Access Denied: Only the issuing buyer business can accept an offer.")

    # Mark offer agreed
    offer.status = "agreed"
    offer.rfq.status = "awarded"

    # Calculate commercial figures
    subtotal = round(offer.offered_quantity * offer.offered_unit_price, 2)
    platform_fee = round(subtotal * 0.015, 2) # 1.5% commission
    tax_amount = round(subtotal * 0.18, 2) # 18% GST/VAT
    total_amount = round(subtotal + platform_fee + tax_amount, 2)

    order_seq = random.randint(1000, 9999)
    order_code = f"PO-2026-{order_seq}"
    batch_id = f"R3-BATCH-{random.randint(100000, 999999)}"

    # Deterministic Cryptographic Chain of Custody Hash (SHA-256)
    timestamp_str = datetime.utcnow().isoformat()
    raw_payload = f"BATCH:{batch_id}|ORDER:{order_code}|BUYER:{offer.rfq.buyer_business_id}|SELLER:{offer.supplier_business_id}|QTY:{offer.offered_quantity}|PRICE:{offer.offered_unit_price}|TIME:{timestamp_str}"
    custody_hash = "0x" + hashlib.sha256(raw_payload.encode("utf-8")).hexdigest()

    new_order = Order(
        order_code=order_code,
        buyer_business_id=offer.rfq.buyer_business_id,
        seller_business_id=offer.supplier_business_id,
        offer_id=offer.id,
        material_title=offer.rfq.title,
        final_quantity_mt=offer.offered_quantity,
        unit_price=offer.offered_unit_price,
        subtotal_amount=subtotal,
        platform_fee=platform_fee,
        tax_amount=tax_amount,
        total_amount=total_amount,
        currency=offer.currency,
        status="placed",
        escrow_status="held_in_escrow (Sandbox Simulator)",
        digital_batch_id=batch_id,
        chain_of_custody_hash=custody_hash,
        co2_reduction_mt=round(offer.offered_quantity * 2.1, 2)
    )
    db.add(new_order)
    await db.commit()
    await db.refresh(new_order)

    return {
        "status": "success",
        "message": "Offer accepted and Purchase Order generated with Escrow Lock",
        "order_id": new_order.id,
        "order_code": new_order.order_code,
        "total_amount": new_order.total_amount,
        "escrow_status": new_order.escrow_status
    }
