from sqlalchemy import Column, String, Boolean, DateTime, ForeignKey, Integer, Float, Text
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid
from app.core.database import Base

def generate_uuid():
    return str(uuid.uuid4())

class RFQ(Base):
    __tablename__ = "rfqs"

    id = Column(String, primary_key=True, default=generate_uuid)
    rfq_code = Column(String, unique=True, index=True, nullable=False) # e.g. RFQ-2026-9812
    buyer_business_id = Column(String, ForeignKey("businesses.id"), nullable=False)
    created_by_user_id = Column(String, ForeignKey("users.id"), nullable=False)
    
    title = Column(String, nullable=False)
    target_delivery_city = Column(String, nullable=False)
    target_delivery_country = Column(String, default="India", nullable=False)
    requested_incoterm = Column(String, default="CIF")
    required_by_date = Column(DateTime, nullable=True)
    status = Column(String, default="open") # 'open', 'offers_received', 'negotiating', 'awarded', 'closed', 'cancelled'
    additional_notes = Column(Text, nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    buyer_business = relationship("Business", foreign_keys=[buyer_business_id], back_populates="rfqs_as_buyer")
    creator = relationship("User", back_populates="rfqs_created")
    items = relationship("RFQItem", back_populates="rfq", cascade="all, delete-orphan")
    offers = relationship("Offer", back_populates="rfq", cascade="all, delete-orphan")

class RFQItem(Base):
    __tablename__ = "rfq_items"

    id = Column(String, primary_key=True, default=generate_uuid)
    rfq_id = Column(String, ForeignKey("rfqs.id"), nullable=False)
    listing_id = Column(String, ForeignKey("material_listings.id"), nullable=True) # Optional link to a specific listing
    
    material_name = Column(String, nullable=False)
    requested_quantity = Column(Float, nullable=False)
    quantity_unit = Column(String, default="MT")
    target_unit_price = Column(Float, nullable=True)
    max_acceptable_moisture = Column(Float, default=1.0)
    min_acceptable_purity = Column(Float, default=98.5)
    
    rfq = relationship("RFQ", back_populates="items")
    listing = relationship("MaterialListing", back_populates="rfq_items")

class Offer(Base):
    __tablename__ = "offers"

    id = Column(String, primary_key=True, default=generate_uuid)
    offer_code = Column(String, unique=True, index=True, nullable=False) # e.g. OFF-2026-4401
    rfq_id = Column(String, ForeignKey("rfqs.id"), nullable=False)
    supplier_business_id = Column(String, ForeignKey("businesses.id"), nullable=False)
    
    offered_quantity = Column(Float, nullable=False)
    offered_unit_price = Column(Float, nullable=False)
    currency = Column(String, default="USD")
    incoterms = Column(String, default="EXW")
    dispatch_lead_days = Column(Integer, default=3)
    payment_terms = Column(String, default="100% Escrow on Inspection")
    status = Column(String, default="submitted") # 'submitted', 'counter_buyer', 'counter_supplier', 'agreed', 'rejected', 'expired'
    valid_until = Column(DateTime, nullable=True)
    terms_conditions = Column(Text, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    rfq = relationship("RFQ", back_populates="offers")
    supplier_business = relationship("Business", foreign_keys=[supplier_business_id], back_populates="offers_as_supplier")
    negotiation_events = relationship("NegotiationEvent", back_populates="offer", cascade="all, delete-orphan")
    order = relationship("Order", back_populates="offer", uselist=False)

class NegotiationEvent(Base):
    __tablename__ = "negotiation_events"

    id = Column(String, primary_key=True, default=generate_uuid)
    offer_id = Column(String, ForeignKey("offers.id"), nullable=False)
    sender_business_id = Column(String, ForeignKey("businesses.id"), nullable=False)
    
    action_type = Column(String, nullable=False) # 'counter_price', 'counter_quantity', 'message', 'accept', 'decline'
    proposed_unit_price = Column(Float, nullable=True)
    proposed_quantity = Column(Float, nullable=True)
    message_content = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    offer = relationship("Offer", back_populates="negotiation_events")
