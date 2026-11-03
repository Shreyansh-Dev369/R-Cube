from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from typing import List
from app.core.database import get_db
from app.models.material import MaterialCategory, MaterialSubcategory
from app.schemas.material import CategoryResponse, SubcategoryResponse

router = APIRouter(prefix="/materials", tags=["Materials Taxonomy"])

@router.get("/categories", response_model=List[CategoryResponse])
async def list_categories(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(MaterialCategory)
        .options(selectinload(MaterialCategory.subcategories))
        .where(MaterialCategory.is_active == True)
        .order_by(MaterialCategory.name)
    )
    categories = result.scalars().all()
    return categories

@router.get("/categories/{slug}", response_model=CategoryResponse)
async def get_category(slug: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(MaterialCategory)
        .options(selectinload(MaterialCategory.subcategories))
        .where(MaterialCategory.slug == slug)
    )
    cat = result.scalars().first()
    if not cat:
        raise HTTPException(status_code=404, detail="Material category not found")
    return cat

@router.get("/subcategories", response_model=List[SubcategoryResponse])
async def list_subcategories(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(MaterialSubcategory).order_by(MaterialSubcategory.name))
    return result.scalars().all()
