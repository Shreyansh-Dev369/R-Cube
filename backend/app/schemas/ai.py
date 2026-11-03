from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from datetime import datetime

class CandidatePrediction(BaseModel):
    class_id: int
    name: str
    category: str
    confidence: float
    grade: str

class AIInferenceResponse(BaseModel):
    id: Optional[str] = None
    predicted_class: str
    category_slug: str
    standard_grade: str
    confidence: float
    entropy_uncertainty: float
    is_unknown_material: bool
    requires_human_verification: bool
    observable_visual_features: Optional[Dict[str, Any]] = None
    laboratory_assay_parameters: Optional[Dict[str, Any]] = None
    indicative_unit_price_usd: float
    indicative_price_source: Optional[str] = None
    estimated_purity_percent: Optional[float] = None
    estimated_moisture_percent: Optional[float] = None
    estimated_contamination_percent: Optional[float] = None
    top3_candidates: List[CandidatePrediction] = []
    visual_dimensions: Optional[Dict[str, int]] = None
    model_version: str

class FeedbackCreate(BaseModel):
    inference_id: str
    corrected_material_class: str
    user_notes: Optional[str] = None

class FeedbackResponse(BaseModel):
    id: str
    inference_id: str
    status: str = "feedback_registered_for_active_learning"
    eligible_for_retraining: bool = True
