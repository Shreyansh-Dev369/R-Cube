from sqlalchemy import Column, String, Boolean, DateTime, ForeignKey, Integer, Float, Text
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid
from app.core.database import Base

def generate_uuid():
    return str(uuid.uuid4())

class Order(Base):
    __tablename__ = "orders"

    id = Column(String, primary_key=True, default=generate_uuid)
    order_code = Column(String, unique=True, index=True, nullable=False) # PO-2026-7719
    buyer_business_id = Column(String, ForeignKey("businesses.id"), nullable=False)
    seller_business_id = Column(String, ForeignKey("businesses.id"), nullable=False)
    offer_id = Column(String, ForeignKey("offers.id"), nullable=True)
    
    material_title = Column(String, nullable=False)
    final_quantity_mt = Column(Float, nullable=False)
    unit_price = Column(Float, nullable=False)
    subtotal_amount = Column(Float, nullable=False)
    platform_fee = Column(Float, default=0.0) # 1.5% marketplace commission
    tax_amount = Column(Float, default=0.0)
    total_amount = Column(Float, nullable=False)
    currency = Column(String, default="USD")
    
    # State transition: Placed -> Inspection -> Dispatched -> In Transit -> Delivered -> Settled
    status = Column(String, default="placed", index=True)
    escrow_status = Column(String, default="held_in_escrow") # 'pending_deposit', 'held_in_escrow', 'released_to_seller', 'disputed'
    
    # Traceability & Circular Material Passport
    digital_batch_id = Column(String, unique=True, nullable=False)
    chain_of_custody_hash = Column(String, nullable=True)
    co2_reduction_mt = Column(Float, default=0.0)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    buyer_business = relationship("Business", foreign_keys=[buyer_business_id], back_populates="orders_as_buyer")
    seller_business = relationship("Business", foreign_keys=[seller_business_id], back_populates="orders_as_seller")
    offer = relationship("Offer", back_populates="order")
    inspection = relationship("Inspection", back_populates="order", uselist=False, cascade="all, delete-orphan")
    invoice = relationship("Invoice", back_populates="order", uselist=False, cascade="all, delete-orphan")
    settlement = relationship("Settlement", back_populates="order", uselist=False, cascade="all, delete-orphan")

class Inspection(Base):
    __tablename__ = "inspections"

    id = Column(String, primary_key=True, default=generate_uuid)
    order_id = Column(String, ForeignKey("orders.id"), nullable=False)
    inspector_agency = Column(String, default="Bureau Veritas Industrial Assays")
    weighbridge_ticket_id = Column(String, nullable=False)
    gross_weight_mt = Column(Float, nullable=False)
    tare_weight_mt = Column(Float, nullable=False)
    net_weight_mt = Column(Float, nullable=False)
    
    verified_purity_percentage = Column(Float, nullable=False)
    verified_moisture_percentage = Column(Float, nullable=False)
    passed = Column(Boolean, default=True)
    inspection_certificate_url = Column(String, nullable=True)
    notes = Column(Text, nullable=True)
    inspected_at = Column(DateTime, default=datetime.utcnow)

    order = relationship("Order", back_populates="inspection")

class Invoice(Base):
    __tablename__ = "invoices"

    id = Column(String, primary_key=True, default=generate_uuid)
    invoice_number = Column(String, unique=True, index=True, nullable=False)
    order_id = Column(String, ForeignKey("orders.id"), nullable=False)
    seller_tax_id = Column(String, nullable=False)
    buyer_tax_id = Column(String, nullable=False)
    
    net_amount = Column(Float, nullable=False)
    tax_rate_percent = Column(Float, default=18.0) # e.g. 18% GST / VAT
    tax_amount = Column(Float, nullable=False)
    gross_total = Column(Float, nullable=False)
    currency = Column(String, default="USD")
    is_paid = Column(Boolean, default=False)
    issued_at = Column(DateTime, default=datetime.utcnow)

    order = relationship("Order", back_populates="invoice")

class Settlement(Base):
    __tablename__ = "settlements"

    id = Column(String, primary_key=True, default=generate_uuid)
    settlement_reference = Column(String, unique=True, nullable=False)
    order_id = Column(String, ForeignKey("orders.id"), nullable=False)
    
    payout_to_seller = Column(Float, nullable=False)
    commission_deducted = Column(Float, nullable=False)
    status = Column(String, default="processed") # 'pending', 'processed', 'reconciled'
    settled_at = Column(DateTime, default=datetime.utcnow)

    order = relationship("Order", back_populates="settlement")
