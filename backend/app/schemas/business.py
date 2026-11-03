from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class BusinessBase(BaseModel):
    legal_name: str
    trade_name: Optional[str] = None
    business_type: str
    tax_id: Optional[str] = None
    country: str = "India"
    state: Optional[str] = None
    city: Optional[str] = None
    address: Optional[str] = None
    supported_roles: str = "both"
    active_role_preference: str = "unified"

class BusinessCreate(BusinessBase):
    pass

class BusinessUpdate(BaseModel):
    trade_name: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    address: Optional[str] = None
    active_role_preference: Optional[str] = None
    tax_id: Optional[str] = None

class BusinessResponse(BusinessBase):
    id: str
    verification_status: str
    iso_certifications: Optional[str] = None
    total_surplus_sold_mt: float
    total_feedstock_procured_mt: float
    co2_emissions_avoided_mt: float
    trust_score: float
    created_at: datetime

    class Config:
        from_attributes = True
