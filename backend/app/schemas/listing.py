from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class ListingImageResponse(BaseModel):
    id: str
    image_url: str
    is_primary: bool
    caption: Optional[str] = None

    class Config:
        from_attributes = True

class ListingBase(BaseModel):
    title: str
    description: str
    category_id: str
    subcategory_id: str
    grade: str
    purity_percentage: float = 99.0
    moisture_percentage: float = 0.5
    contamination_percentage: float = 0.2
    material_form: str = "Baled"
    packaging_type: str = "Jumbo Bags (1 MT)"
    quantity_available: float
    quantity_unit: str = "MT"
    min_order_quantity: float = 1.0
    unit_price: float
    currency: str = "USD"
    pricing_model: str = "rfq_negotiable"
    facility_name: str
    origin_city: str
    origin_state: str
    origin_country: str = "India"
    incoterms_offered: str = "EXW / FOB"
    ready_for_dispatch_days: int = 2

class ListingCreate(ListingBase):
    image_urls: List[str] = []
    ai_predicted_material: Optional[str] = None
    ai_confidence_score: Optional[float] = None

class ListingResponse(ListingBase):
    id: str
    listing_code: str
    business_id: str
    business_name: Optional[str] = None
    business_verification: Optional[str] = None
    status: str
    is_demo_seed: bool = False
    ai_verified: bool
    ai_predicted_material: Optional[str] = None
    ai_confidence_score: Optional[float] = None
    has_laboratory_assay: bool
    assay_lab_name: Optional[str] = None
    images: List[ListingImageResponse] = []
    created_at: datetime

    class Config:
        from_attributes = True
