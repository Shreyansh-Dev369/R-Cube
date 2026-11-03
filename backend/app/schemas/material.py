from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class SubcategoryResponse(BaseModel):
    id: str
    slug: str
    name: str
    standard_grade: Optional[str] = None
    typical_form: Optional[str] = None
    pricing_unit: str = "MT"
    reference_benchmark_price: Optional[float] = None

    class Config:
        from_attributes = True

class CategoryResponse(BaseModel):
    id: str
    slug: str
    name: str
    code: str
    description: str
    icon: str
    carbon_intensity_factor: float
    subcategories: List[SubcategoryResponse] = []

    class Config:
        from_attributes = True
