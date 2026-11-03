from sqlalchemy import Column, String, Boolean, DateTime, ForeignKey, Float, Text
from datetime import datetime
import uuid
from app.core.database import Base

def generate_uuid():
    return str(uuid.uuid4())

class AIInference(Base):
    __tablename__ = "ai_inferences"

    id = Column(String, primary_key=True, default=generate_uuid)
    image_filename = Column(String, nullable=False)
    image_url = Column(String, nullable=False)
    
    predicted_class = Column(String, nullable=False)
    category_slug = Column(String, nullable=False)
    confidence = Column(Float, nullable=False)
    entropy_uncertainty = Column(Float, default=0.15)
    is_unknown_material = Column(Boolean, default=False) # Triggered when entropy exceeds threshold or confidence < 0.60
    
    top3_candidates = Column(Text, nullable=True) # JSON representation of top 3 predictions with probs
    extracted_features = Column(Text, nullable=True) # JSON: estimated grade, surface form, contamination
    
    model_version = Column(String, default="EfficientNet-B0-R3-Industrial-v1.4")
    human_verified = Column(Boolean, default=False)
    verified_class = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class FeedbackLabel(Base):
    __tablename__ = "feedback_labels"

    id = Column(String, primary_key=True, default=generate_uuid)
    inference_id = Column(String, ForeignKey("ai_inferences.id"), nullable=False)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    original_prediction = Column(String, nullable=False)
    corrected_material_class = Column(String, nullable=False)
    user_notes = Column(Text, nullable=True)
    verified_by_expert = Column(Boolean, default=True)
    eligible_for_retraining = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
