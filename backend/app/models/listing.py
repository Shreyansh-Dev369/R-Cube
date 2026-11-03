from sqlalchemy import Column, String, Boolean, DateTime, ForeignKey, Integer, Float, Text
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid
from app.core.database import Base

def generate_uuid():
    return str(uuid.uuid4())

class MaterialListing(Base):
    __tablename__ = "material_listings"

    id = Column(String, primary_key=True, default=generate_uuid)
    listing_code = Column(String, unique=True, index=True, nullable=False) # e.g. RC-2026-CU-0089
    business_id = Column(String, ForeignKey("businesses.id"), nullable=False)
    created_by_user_id = Column(String, ForeignKey("users.id"), nullable=False)
    category_id = Column(String, ForeignKey("material_categories.id"), nullable=False)
    subcategory_id = Column(String, ForeignKey("material_subcategories.id"), nullable=False)
    
    title = Column(String, nullable=False, index=True)
    description = Column(Text, nullable=False)
    
    # Material Technical Specifications
    grade = Column(String, nullable=False) # e.g. 'ISRI Millberry 99.99%', 'HMS 1/2 (80:20)', 'Hot Washed rPET Flakes'
    purity_percentage = Column(Float, default=99.0)
    moisture_percentage = Column(Float, default=0.5)
    contamination_percentage = Column(Float, default=0.2)
    material_form = Column(String, default="Baled") # 'Baled', 'Shredded', 'Flakes', 'Regrind', 'Ingot', 'Pellets', 'Turnings'
    packaging_type = Column(String, default="Jumbo Bags (1 MT)") # 'Bulk Loose', 'Jumbo Bags', 'Bundled Strips', 'Steel Drums'
    
    # Commercial Quantity & Pricing
    quantity_available = Column(Float, nullable=False)
    quantity_unit = Column(String, default="MT") # 'MT', 'kg', 'units'
    min_order_quantity = Column(Float, default=1.0)
    unit_price = Column(Float, nullable=False)
    currency = Column(String, default="USD")
    pricing_model = Column(String, default="rfq_negotiable") # 'fixed', 'rfq_negotiable', 'index_linked'
    
    # Location & Logistics
    facility_name = Column(String, nullable=False)
    origin_city = Column(String, nullable=False)
    origin_state = Column(String, nullable=False)
    origin_country = Column(String, default="India", nullable=False)
    incoterms_offered = Column(String, default="EXW / FOB") # 'EXW', 'FOB', 'CIF', 'DAP'
    ready_for_dispatch_days = Column(Integer, default=2)
    
    # Status Lifecycle: Draft -> Review -> Published -> Reserved -> Sold
    status = Column(String, default="published", index=True) 
    is_demo_seed = Column(Boolean, default=False) 
    
    # AI Vision and Classification Attributes
    ai_verified = Column(Boolean, default=False)
    ai_predicted_material = Column(String, nullable=True)
    ai_confidence_score = Column(Float, nullable=True)
    ai_extracted_features = Column(Text, nullable=True) # JSON string of attributes
    
    # Lab & Compliance Verification
    has_laboratory_assay = Column(Boolean, default=True)
    assay_lab_name = Column(String, default="SGS Certified / Bureau Veritas Verified")
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    business = relationship("Business", back_populates="listings")
    creator = relationship("User", back_populates="listings_created")
    category = relationship("MaterialCategory", back_populates="listings")
    subcategory = relationship("MaterialSubcategory", back_populates="listings")
    images = relationship("ListingImage", back_populates="listing", cascade="all, delete-orphan")
    rfq_items = relationship("RFQItem", back_populates="listing")

class ListingImage(Base):
    __tablename__ = "listing_images"

    id = Column(String, primary_key=True, default=generate_uuid)
    listing_id = Column(String, ForeignKey("material_listings.id"), nullable=False)
    image_url = Column(String, nullable=False)
    is_primary = Column(Boolean, default=False)
    caption = Column(String, nullable=True)
    ai_analyzed = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    listing = relationship("MaterialListing", back_populates="images")
