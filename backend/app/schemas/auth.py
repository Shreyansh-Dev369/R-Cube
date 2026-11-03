from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    phone: Optional[str] = None

class UserCreate(UserBase):
    password: str
    business_legal_name: str
    business_type: str = "Manufacturer"
    country: str = "India"
    tax_id: Optional[str] = None # GSTIN / PAN / VAT
    operating_role: str = "both" # 'both', 'buyer', 'seller'

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_id: str
    email: str
    business_id: str
    business_name: str
    role_mode: str

class UserResponse(UserBase):
    id: str
    is_active: bool
    is_superuser: bool
    created_at: datetime

    class Config:
        from_attributes = True
