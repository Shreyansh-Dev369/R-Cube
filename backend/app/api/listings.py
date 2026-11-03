from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, or_, and_
from sqlalchemy.orm import selectinload
from typing import List, Optional
import random
from app.core.database import get_db
from app.api.auth import get_current_user, get_current_business
from app.models.user import User
from app.models.business import Business
from app.models.listing import MaterialListing, ListingImage
from app.models.material import MaterialCategory
from app.schemas.listing import ListingCreate, ListingResponse

router = APIRouter(prefix="/listings", tags=["Material Listings"])

@router.get("", response_model=List[ListingResponse])
async def search_listings(
    q: Optional[str] = Query(None, description="Search keyword in title, grade, or description"),
    category: Optional[str] = Query(None, description="Category slug"),
    min_price: Optional[float] = Query(None),
    max_price: Optional[float] = Query(None),
    city: Optional[str] = Query(None),
    form: Optional[str] = Query(None),
    status: str = Query("published"),
    sort_by: str = Query("newest"), # 'newest', 'price_asc', 'price_desc', 'purity'
    limit: int = Query(50, ge=1, le=100),
    db: AsyncSession = Depends(get_db)
):
    query = (
        select(MaterialListing)
        .options(
            selectinload(MaterialListing.images),
            selectinload(MaterialListing.business),
            selectinload(MaterialListing.category)
        )
    )

    conditions = []
    if status != "all":
        conditions.append(MaterialListing.status == status)

    if q:
        search_filter = or_(
            MaterialListing.title.ilike(f"%{q}%"),
            MaterialListing.grade.ilike(f"%{q}%"),
            MaterialListing.description.ilike(f"%{q}%"),
            MaterialListing.origin_city.ilike(f"%{q}%")
        )
        conditions.append(search_filter)

    if category:
        # Join category by slug
        cat_res = await db.execute(select(MaterialCategory).where(MaterialCategory.slug == category))
        cat_obj = cat_res.scalars().first()
        if cat_obj:
            conditions.append(MaterialListing.category_id == cat_obj.id)

    if min_price is not None:
        conditions.append(MaterialListing.unit_price >= min_price)
    if max_price is not None:
        conditions.append(MaterialListing.unit_price <= max_price)
    if city:
        conditions.append(MaterialListing.origin_city.ilike(f"%{city}%"))
    if form:
        conditions.append(MaterialListing.material_form.ilike(f"%{form}%"))

    if conditions:
        query = query.where(and_(*conditions))

    if sort_by == "price_asc":
        query = query.order_by(MaterialListing.unit_price.asc())
    elif sort_by == "price_desc":
        query = query.order_by(MaterialListing.unit_price.desc())
    elif sort_by == "purity":
        query = query.order_by(MaterialListing.purity_percentage.desc())
    else:
        query = query.order_by(MaterialListing.created_at.desc())

    query = query.limit(limit)
    result = await db.execute(query)
    listings = result.scalars().all()

    # Format response with business info
    out = []
    for l in listings:
        resp = ListingResponse.from_orm(l)
        if l.business:
            resp.business_name = l.business.legal_name
            resp.business_verification = l.business.verification_status
        out.append(resp)
    return out

@router.get("/{id}", response_model=ListingResponse)
async def get_listing_detail(id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(MaterialListing)
        .options(
            selectinload(MaterialListing.images),
            selectinload(MaterialListing.business),
            selectinload(MaterialListing.category),
            selectinload(MaterialListing.subcategory)
        )
        .where(MaterialListing.id == id)
    )
    listing = result.scalars().first()
    if not listing:
        raise HTTPException(status_code=404, detail="Material listing not found")

    resp = ListingResponse.from_orm(listing)
    if listing.business:
        resp.business_name = listing.business.legal_name
        resp.business_verification = listing.business.verification_status
    return resp

@router.post("", response_model=ListingResponse)
async def create_listing(
    req: ListingCreate,
    user: User = Depends(get_current_user),
    business: Business = Depends(get_current_business),
    db: AsyncSession = Depends(get_db)
):
    code_seq = random.randint(1000, 9999)
    listing_code = f"RC-2026-{req.material_form[:2].upper()}-{code_seq}"

    new_listing = MaterialListing(
        listing_code=listing_code,
        business_id=business.id,
        created_by_user_id=user.id,
        category_id=req.category_id,
        subcategory_id=req.subcategory_id,
        title=req.title,
        description=req.description,
        grade=req.grade,
        purity_percentage=req.purity_percentage,
        moisture_percentage=req.moisture_percentage,
        contamination_percentage=req.contamination_percentage,
        material_form=req.material_form,
        packaging_type=req.packaging_type,
        quantity_available=req.quantity_available,
        quantity_unit=req.quantity_unit,
        min_order_quantity=req.min_order_quantity,
        unit_price=req.unit_price,
        currency=req.currency,
        pricing_model=req.pricing_model,
        facility_name=req.facility_name,
        origin_city=req.origin_city,
        origin_state=req.origin_state,
        origin_country=req.origin_country,
        incoterms_offered=req.incoterms_offered,
        ready_for_dispatch_days=req.ready_for_dispatch_days,
        status="published",
        ai_verified=bool(req.ai_predicted_material),
        ai_predicted_material=req.ai_predicted_material,
        ai_confidence_score=req.ai_confidence_score,
        has_laboratory_assay=True,
        assay_lab_name="SGS Global Testing & Verification"
    )
    db.add(new_listing)
    await db.flush()

    for idx, url in enumerate(req.image_urls):
        img = ListingImage(
            listing_id=new_listing.id,
            image_url=url,
            is_primary=(idx == 0),
            caption=f"Lot photo {idx+1}"
        )
        db.add(img)

    await db.commit()
    await db.refresh(new_listing)

    # Return refreshed object
    return await get_listing_detail(new_listing.id, db)
