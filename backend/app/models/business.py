from sqlalchemy import Column, String, Boolean, DateTime, ForeignKey, Integer, Float, Text, Enum
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid
from app.core.database import Base

def generate_uuid():
    return str(uuid.uuid4())

class Business(Base):
    __tablename__ = "businesses"

    id = Column(String, primary_key=True, default=generate_uuid)
    legal_name = Column(String, nullable=False, index=True)
    trade_name = Column(String, nullable=True)
    business_type = Column(String, nullable=False) # e.g., 'Manufacturer', 'Recycler', 'Smelter', 'Trader', 'OEM'
    tax_id = Column(String, nullable=True, index=True) # GSTIN, PAN, VAT, EIN
    country = Column(String, default="India", nullable=False)
    state = Column(String, nullable=True)
    city = Column(String, nullable=True)
    address = Column(Text, nullable=True)
    postal_code = Column(String, nullable=True)
    website = Column(String, nullable=True)
    
    # Unified Marketplace Role (Crucial B2B Requirement)
    # A single business can buy AND sell materials
    supported_roles = Column(String, default="both") # 'buyer', 'seller', 'both'
    active_role_preference = Column(String, default="unified") # 'unified', 'buyer', 'seller'
    
    # Business Verification & Trust
    verification_status = Column(String, default="verified") # 'unverified', 'submitted', 'under_review', 'verified', 'rejected'
    verification_notes = Column(Text, nullable=True)
    verified_at = Column(DateTime, nullable=True)
    iso_certifications = Column(Text, default="ISO 9001, ISO 14001, R2v3")
    
    # Circular Economy & Environmental Metrics
    total_surplus_sold_mt = Column(Float, default=0.0)
    total_feedstock_procured_mt = Column(Float, default=0.0)
    co2_emissions_avoided_mt = Column(Float, default=0.0)
    trust_score = Column(Float, default=96.5)

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    members = relationship("BusinessMember", back_populates="business", cascade="all, delete-orphan")
    listings = relationship("MaterialListing", back_populates="business", cascade="all, delete-orphan")
    rfqs_as_buyer = relationship("RFQ", foreign_keys="RFQ.buyer_business_id", back_populates="buyer_business")
    offers_as_supplier = relationship("Offer", foreign_keys="Offer.supplier_business_id", back_populates="supplier_business")
    orders_as_buyer = relationship("Order", foreign_keys="Order.buyer_business_id", back_populates="buyer_business")
    orders_as_seller = relationship("Order", foreign_keys="Order.seller_business_id", back_populates="seller_business")

class BusinessMember(Base):
    __tablename__ = "business_members"

    id = Column(String, primary_key=True, default=generate_uuid)
    business_id = Column(String, ForeignKey("businesses.id"), nullable=False)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    role = Column(String, default="owner") # 'owner', 'procurement_manager', 'sales_manager', 'compliance_officer', 'viewer'
    created_at = Column(DateTime, default=datetime.utcnow)

    business = relationship("Business", back_populates="members")
    user = relationship("User", back_populates="business_memberships")
