"""
FastAPI Router for AgriVision AI:
- Photograph-based field condition analysis
- Multi-crop suitability recommendation
- Certified agricultural product matching and input budget planner
"""
from __future__ import annotations

import logging
from typing import Dict, List, Optional, Any
from fastapi import APIRouter, HTTPException, Query, Body
from pydantic import BaseModel, Field

from app.models.vision_analyzer import (
    analyze_field_image,
    generate_recommendations,
    compare_crop_growth,
    screen_pest_disease,
    generate_crop_action_calendar,
    CERTIFIED_AGRI_PRODUCTS,
    TN_DISTRICT_PROFILES
)

logger = logging.getLogger(__name__)

router = APIRouter(tags=["AgriVision AI"])


class ImageAnalysisRequest(BaseModel):
    image_base64: Optional[str] = Field(None, description="Base64 encoded photograph of soil/field")
    district: str = Field(default="Thanjavur", description="Tamil Nadu district")
    soil_type: Optional[str] = Field(default=None, description="User reported soil type if known")
    has_soil_test_card: bool = Field(default=False, description="Whether farmer uploaded a verified soil test report")


class CropProductRecommendationRequest(BaseModel):
    district: str = Field(default="Thanjavur", description="Tamil Nadu district")
    land_area_acres: float = Field(default=2.0, ge=0.1, le=100.0, description="Farm size in acres")
    season: str = Field(default="Samba", description="Current/upcoming agricultural season")
    water_availability: str = Field(default="Moderate", description="Water availability: Abundant/Moderate/Limited/Scarce")
    irrigation_method: str = Field(default="Canal / Flood", description="Irrigation method: Canal/Drip/Sprinkler/Rainfed/AWD")
    farming_budget_per_acre: float = Field(default=25000.0, ge=1000.0, description="Available budget per acre in INR")
    soil_type: Optional[str] = Field(default=None, description="Known soil type")
    has_soil_test_card: bool = Field(default=False, description="True if official Soil Health Card is used")
    image_features: Optional[Dict[str, Any]] = Field(default=None, description="Extracted visual features from AgriVision scan")


@router.post("/analyze-field")
async def analyze_field(payload: ImageAnalysisRequest):
    """
    Process field photo and return ground canopy coverage, visual soil darkness proxy,
    surface moisture estimate, and scientific safeguard notices.
    """
    try:
        result = analyze_field_image(
            image_base64=payload.image_base64,
            district=payload.district,
            soil_type_input=payload.soil_type
        )
        result["has_soil_test_card"] = payload.has_soil_test_card
        return result
    except Exception as exc:
        logger.error(f"Error in field analysis: {exc}")
        raise HTTPException(status_code=500, detail=f"Image analysis failed: {str(exc)}")


@router.post("/crop-product-recommendations")
async def get_crop_product_recommendations(payload: CropProductRecommendationRequest):
    """
    Generate ranked multi-crop suitability recommendations and dynamically matched
    certified seeds, fertilizers, and bio-inputs with an acre-based shopping checklist.
    """
    try:
        result = generate_recommendations(
            district=payload.district,
            land_area_acres=payload.land_area_acres,
            season=payload.season,
            water_availability=payload.water_availability,
            irrigation_method=payload.irrigation_method,
            farming_budget_per_acre=payload.farming_budget_per_acre,
            soil_type=payload.soil_type,
            image_features=payload.image_features
        )
        return result
    except Exception as exc:
        logger.error(f"Error in recommendation generation: {exc}")
        raise HTTPException(status_code=500, detail=f"Recommendation failed: {str(exc)}")


@router.get("/products")
async def get_certified_products(crop: Optional[str] = Query(None, description="Filter by crop name")):
    """
    List verified agricultural inputs available through registered regional suppliers.
    """
    if crop and crop in CERTIFIED_AGRI_PRODUCTS:
        return {
            "crop": crop,
            "products": CERTIFIED_AGRI_PRODUCTS[crop]
        }
    return {
        "all_products": CERTIFIED_AGRI_PRODUCTS
    }


@router.get("/districts")
async def get_district_profiles():
    """
    List supported Tamil Nadu agro-climatic district profiles.
    """
    return {
        "districts": list(TN_DISTRICT_PROFILES.keys()),
        "profiles": TN_DISTRICT_PROFILES
    }


class CropGrowthCompareRequest(BaseModel):
    baseline_image_base64: Optional[str] = Field(None, description="Base64 photo of earlier stage")
    current_image_base64: Optional[str] = Field(None, description="Base64 photo of current stage")
    days_elapsed: int = Field(default=25, ge=1, le=200, description="Days elapsed since baseline / sowing")
    crop_name: str = Field(default="Paddy", description="Name of crop")


class PestDiseaseScreeningRequest(BaseModel):
    image_base64: Optional[str] = Field(None, description="Close-up leaf or foliar photograph")
    crop_name: str = Field(default="Paddy", description="Name of crop being screened")


@router.post("/crop-growth-compare")
async def compare_growth(payload: CropGrowthCompareRequest):
    """
    Compare chronological photos to observe visible canopy spread, yellowing,
    and milestone stages with scientific lighting/viewpoint warnings.
    """
    try:
        result = compare_crop_growth(
            baseline_base64=payload.baseline_image_base64,
            current_base64=payload.current_image_base64,
            days_elapsed=payload.days_elapsed,
            crop_name=payload.crop_name
        )
        return result
    except Exception as exc:
        logger.error(f"Error in growth comparison: {exc}")
        raise HTTPException(status_code=500, detail=f"Growth comparison failed: {str(exc)}")


@router.post("/pest-disease-screening")
async def screen_pest(payload: PestDiseaseScreeningRequest):
    """
    Screen leaf image for symptoms of major pests/pathogens with IPM safe guidance.
    Clearly marks AI preliminary screening vs certified pathology diagnosis.
    """
    try:
        result = screen_pest_disease(
            image_base64=payload.image_base64,
            crop_name=payload.crop_name
        )
        return result
    except Exception as exc:
        logger.error(f"Error in pest screening: {exc}")
        raise HTTPException(status_code=500, detail=f"Pest screening failed: {str(exc)}")


@router.get("/action-calendar")
async def get_action_calendar(
    crop: str = Query(default="Paddy", description="Crop name"),
    sowing_date: str = Query(default="2026-10-01", description="Sowing date (YYYY-MM-DD)"),
    district: str = Query(default="Thanjavur", description="Tamil Nadu district")
):
    """
    Generate personalized farm task calendar based on TNAU Crop Production Guide.
    """
    try:
        result = generate_crop_action_calendar(
            crop_name=crop,
            sowing_date_str=sowing_date,
            district=district
        )
        return result
    except Exception as exc:
        logger.error(f"Error in action calendar: {exc}")
        raise HTTPException(status_code=500, detail=f"Action calendar failed: {str(exc)}")

