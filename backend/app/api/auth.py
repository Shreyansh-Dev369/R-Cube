from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import Optional
from app.core.database import get_db
from app.core.security import get_password_hash, verify_password, create_access_token, decode_access_token
from app.models.user import User
from app.models.business import Business, BusinessMember
from app.schemas.auth import UserCreate, UserLogin, Token, UserResponse

router = APIRouter(prefix="/auth", tags=["Authentication"])

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")

async def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: AsyncSession = Depends(get_db)
) -> User:
    payload = decode_access_token(token)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired authentication token"
        )
    user_id = payload.get("sub")
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User ID not found in token"
        )
    
    result = await db.execute(select(User).where(User.id == user_id))
    user = result.scalars().first()
    if not user or not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User account inactive or not found"
        )
    return user

async def get_current_business(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
) -> Business:
    result = await db.execute(
        select(BusinessMember).where(BusinessMember.user_id == user.id)
    )
    membership = result.scalars().first()
    if not membership:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User has no registered business association"
        )
    
    biz_result = await db.execute(select(Business).where(Business.id == membership.business_id))
    business = biz_result.scalars().first()
    if not business:
        raise HTTPException(status_code=404, detail="Business profile not found")
    return business

@router.post("/register", response_model=Token)
async def register(req: UserCreate, db: AsyncSession = Depends(get_db)):
    # Check if user already exists
    existing = await db.execute(select(User).where(User.email == req.email))
    if existing.scalars().first():
        raise HTTPException(status_code=400, detail="An account with this email already exists")

    # Create User
    new_user = User(
        email=req.email,
        full_name=req.full_name,
        phone=req.phone,
        hashed_password=get_password_hash(req.password)
    )
    db.add(new_user)
    await db.flush()

    # Create Unified Business Profile
    new_business = Business(
        legal_name=req.business_legal_name,
        business_type=req.business_type,
        country=req.country,
        tax_id=req.tax_id,
        supported_roles=req.operating_role, # Default 'both' (crucial B2B marketplace rule)
        active_role_preference="unified",
        verification_status="verified" if req.tax_id else "submitted"
    )
    db.add(new_business)
    await db.flush()

    # Create Membership
    membership = BusinessMember(
        business_id=new_business.id,
        user_id=new_user.id,
        role="owner"
    )
    db.add(membership)
    await db.commit()
    await db.refresh(new_user)
    await db.refresh(new_business)

    # Issue JWT Token
    token_data = {
        "sub": new_user.id,
        "email": new_user.email,
        "business_id": new_business.id,
        "business_name": new_business.legal_name,
        "role_mode": new_business.active_role_preference
    }
    access_token = create_access_token(token_data)

    return Token(
        access_token=access_token,
        token_type="bearer",
        user_id=new_user.id,
        email=new_user.email,
        business_id=new_business.id,
        business_name=new_business.legal_name,
        role_mode=new_business.active_role_preference
    )

@router.post("/login", response_model=Token)
async def login(req: UserLogin, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.email == req.email))
    user = result.scalars().first()
    if not user or not verify_password(req.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    # Get associated business
    member_res = await db.execute(select(BusinessMember).where(BusinessMember.user_id == user.id))
    member = member_res.scalars().first()
    
    business_id = ""
    business_name = ""
    role_mode = "unified"
    if member:
        biz_res = await db.execute(select(Business).where(Business.id == member.business_id))
        biz = biz_res.scalars().first()
        if biz:
            business_id = biz.id
            business_name = biz.legal_name
            role_mode = biz.active_role_preference

    token_data = {
        "sub": user.id,
        "email": user.email,
        "business_id": business_id,
        "business_name": business_name,
        "role_mode": role_mode
    }
    access_token = create_access_token(token_data)

    return Token(
        access_token=access_token,
        token_type="bearer",
        user_id=user.id,
        email=user.email,
        business_id=business_id,
        business_name=business_name,
        role_mode=role_mode
    )

@router.get("/me")
async def get_me(
    user: User = Depends(get_current_user),
    business: Business = Depends(get_current_business)
):
    return {
        "user": {
            "id": user.id,
            "email": user.email,
            "full_name": user.full_name,
            "phone": user.phone,
            "is_active": user.is_active
        },
        "business": {
            "id": business.id,
            "legal_name": business.legal_name,
            "business_type": business.business_type,
            "country": business.country,
            "city": business.city,
            "tax_id": business.tax_id,
            "supported_roles": business.supported_roles,
            "active_role_preference": business.active_role_preference,
            "verification_status": business.verification_status,
            "trust_score": business.trust_score,
            "co2_emissions_avoided_mt": business.co2_emissions_avoided_mt,
            "total_surplus_sold_mt": business.total_surplus_sold_mt,
            "total_feedstock_procured_mt": business.total_feedstock_procured_mt
        }
    }

@router.post("/switch-mode")
async def switch_mode(
    mode: str, # 'unified', 'buyer', 'seller'
    business: Business = Depends(get_current_business),
    db: AsyncSession = Depends(get_db)
):
    if mode not in ["unified", "buyer", "seller"]:
        raise HTTPException(status_code=400, detail="Invalid mode. Must be 'unified', 'buyer', or 'seller'.")
    
    business.active_role_preference = mode
    await db.commit()
    return {"status": "success", "active_role_preference": business.active_role_preference}
