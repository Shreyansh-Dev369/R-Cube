from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class RFQItemCreate(BaseModel):
    material_name: str
    listing_id: Optional[str] = None
    requested_quantity: float
    quantity_unit: str = "MT"
    target_unit_price: Optional[float] = None
    max_acceptable_moisture: float = 1.0
    min_acceptable_purity: float = 98.5

class RFQCreate(BaseModel):
    title: str
    target_delivery_city: str
    target_delivery_country: str = "India"
    requested_incoterm: str = "CIF"
    required_by_date: Optional[datetime] = None
    additional_notes: Optional[str] = None
    items: List[RFQItemCreate]

class RFQItemResponse(RFQItemCreate):
    id: str
    rfq_id: str

    class Config:
        from_attributes = True

class NegotiationEventResponse(BaseModel):
    id: str
    offer_id: str
    sender_business_id: str
    sender_business_name: Optional[str] = None
    action_type: str
    proposed_unit_price: Optional[float] = None
    proposed_quantity: Optional[float] = None
    message_content: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True

class OfferCreate(BaseModel):
    rfq_id: str
    offered_quantity: float
    offered_unit_price: float
    currency: str = "USD"
    incoterms: str = "EXW"
    dispatch_lead_days: int = 3
    payment_terms: str = "100% Escrow on Inspection"
    terms_conditions: Optional[str] = None

class OfferResponse(OfferCreate):
    id: str
    offer_code: str
    supplier_business_id: str
    supplier_business_name: Optional[str] = None
    status: str
    created_at: datetime
    negotiation_events: List[NegotiationEventResponse] = []

    class Config:
        from_attributes = True

class RFQResponse(BaseModel):
    id: str
    rfq_code: str
    buyer_business_id: str
    buyer_business_name: Optional[str] = None
    title: str
    target_delivery_city: str
    target_delivery_country: str
    requested_incoterm: str
    status: str
    additional_notes: Optional[str] = None
    created_at: datetime
    items: List[RFQItemResponse] = []
    offers: List[OfferResponse] = []

    class Config:
        from_attributes = True
