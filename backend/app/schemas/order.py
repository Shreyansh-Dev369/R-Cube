from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class InspectionResponse(BaseModel):
    id: str
    inspector_agency: str
    weighbridge_ticket_id: str
    gross_weight_mt: float
    tare_weight_mt: float
    net_weight_mt: float
    verified_purity_percentage: float
    verified_moisture_percentage: float
    passed: bool
    notes: Optional[str] = None
    inspected_at: datetime

    class Config:
        from_attributes = True

class InvoiceResponse(BaseModel):
    id: str
    invoice_number: str
    seller_tax_id: str
    buyer_tax_id: str
    net_amount: float
    tax_rate_percent: float
    tax_amount: float
    gross_total: float
    currency: str
    is_paid: bool
    issued_at: datetime

    class Config:
        from_attributes = True

class SettlementResponse(BaseModel):
    id: str
    settlement_reference: str
    payout_to_seller: float
    commission_deducted: float
    status: str
    settled_at: datetime

    class Config:
        from_attributes = True

class OrderResponse(BaseModel):
    id: str
    order_code: str
    buyer_business_id: str
    buyer_business_name: Optional[str] = None
    seller_business_id: str
    seller_business_name: Optional[str] = None
    material_title: str
    final_quantity_mt: float
    unit_price: float
    subtotal_amount: float
    platform_fee: float
    tax_amount: float
    total_amount: float
    currency: str
    status: str
    escrow_status: str
    digital_batch_id: str
    chain_of_custody_hash: Optional[str] = None
    co2_reduction_mt: float
    created_at: datetime
    inspection: Optional[InspectionResponse] = None
    invoice: Optional[InvoiceResponse] = None
    settlement: Optional[SettlementResponse] = None

    class Config:
        from_attributes = True
