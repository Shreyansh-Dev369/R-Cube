from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Optional
import json
import uuid
import os
from app.core.database import get_db
from app.core.config import settings
from app.models.ai import AIInference, FeedbackLabel
from app.schemas.ai import AIInferenceResponse, FeedbackCreate, FeedbackResponse
from app.ai.classifier import classifier
from app.ai.evaluator import run_model_benchmark_audit

router = APIRouter(prefix="/ai", tags=["Material Intelligence & Computer Vision"])

@router.post("/classify", response_model=AIInferenceResponse)
async def classify_material_image(
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_db)
):
    contents = await file.read()
    if len(contents) == 0:
        raise HTTPException(status_code=400, detail="Empty image file received")

    # Save to uploads dir
    file_ext = os.path.splitext(file.filename or "sample.jpg")[1] or ".jpg"
    saved_filename = f"{uuid.uuid4()}{file_ext}"
    saved_path = os.path.join(settings.UPLOAD_DIR, saved_filename)
    with open(saved_path, "wb") as f:
        f.write(contents)

    # Run PyTorch EfficientNet-B0 inference engine
    pred_res = classifier.predict_image(contents, filename=file.filename or "upload.jpg")
    
    if "error" in pred_res:
        raise HTTPException(status_code=422, detail=pred_res["error"])

    # Persist inference record
    inference_record = AIInference(
        image_filename=saved_filename,
        image_url=f"/uploads/{saved_filename}",
        predicted_class=pred_res["predicted_class"],
        category_slug=pred_res["category_slug"],
        confidence=pred_res["confidence"],
        entropy_uncertainty=pred_res["entropy_uncertainty"],
        is_unknown_material=pred_res["is_unknown_material"],
        top3_candidates=json.dumps(pred_res.get("top3_candidates", [])),
        extracted_features=json.dumps({
            "observable_visual_features": pred_res.get("observable_visual_features"),
            "laboratory_assay_parameters": pred_res.get("laboratory_assay_parameters"),
            "indicative_unit_price_usd": pred_res.get("indicative_unit_price_usd"),
            "indicative_price_source": pred_res.get("indicative_price_source")
        }),
        model_version=pred_res["model_version"]
    )
    db.add(inference_record)
    await db.commit()
    await db.refresh(inference_record)

    pred_res["id"] = inference_record.id
    return pred_res

@router.post("/feedback", response_model=FeedbackResponse)
async def submit_human_feedback(
    req: FeedbackCreate,
    user_id: Optional[str] = None,
    db: AsyncSession = Depends(get_db)
):
    record = FeedbackLabel(
        inference_id=req.inference_id,
        user_id=user_id or "anonymous-inspector",
        original_prediction="model-inference",
        corrected_material_class=req.corrected_material_class,
        user_notes=req.user_notes,
        verified_by_expert=True,
        eligible_for_retraining=True
    )
    db.add(record)
    await db.commit()
    await db.refresh(record)

    return FeedbackResponse(
        id=record.id,
        inference_id=record.inference_id,
        status="feedback_registered_for_active_learning",
        eligible_for_retraining=True
    )

@router.get("/benchmark")
async def get_model_benchmark_audit():
    """Returns technical audit of EfficientNet-B0 material intelligence engine."""
    report = run_model_benchmark_audit()
    return report
