from sqlalchemy import Column, String, Boolean, DateTime, ForeignKey, Integer, Float, Text
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid
from app.core.database import Base

def generate_uuid():
    return str(uuid.uuid4())

class MaterialCategory(Base):
    __tablename__ = "material_categories"

    id = Column(String, primary_key=True, default=generate_uuid)
    slug = Column(String, unique=True, index=True, nullable=False)
    name = Column(String, nullable=False)
    code = Column(String, unique=True, nullable=False) # e.g., 'FER', 'NON-FER', 'POLY', 'BATT'
    description = Column(Text, nullable=False)
    icon = Column(String, default="Layers")
    carbon_intensity_factor = Column(Float, default=2.1) # MT CO2 saved per MT recycled
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    subcategories = relationship("MaterialSubcategory", back_populates="category", cascade="all, delete-orphan")
    listings = relationship("MaterialListing", back_populates="category")

class MaterialSubcategory(Base):
    __tablename__ = "material_subcategories"

    id = Column(String, primary_key=True, default=generate_uuid)
    category_id = Column(String, ForeignKey("material_categories.id"), nullable=False)
    slug = Column(String, index=True, nullable=False)
    name = Column(String, nullable=False)
    standard_grade = Column(String, nullable=True) # e.g., 'ISIRI / ISRI specification'
    typical_form = Column(String, nullable=True) # e.g., 'Baled', 'Shredded', 'Flakes', 'Ingot'
    pricing_unit = Column(String, default="MT") # 'MT', 'kg', 'unit'
    reference_benchmark_price = Column(Float, nullable=True) # indicative price per unit in USD
    created_at = Column(DateTime, default=datetime.utcnow)

    category = relationship("MaterialCategory", back_populates="subcategories")
    listings = relationship("MaterialListing", back_populates="subcategory")
