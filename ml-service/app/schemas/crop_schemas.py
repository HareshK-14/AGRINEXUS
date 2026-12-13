from __future__ import annotations

from typing import Dict, List, Optional
from pydantic import BaseModel, Field, field_validator


class CropRecommendationRequest(BaseModel):
    """Input payload for crop recommendation."""

    N: float = Field(..., description="Nitrogen content in soil (kg/ha)", ge=0, le=300)
    P: float = Field(..., description="Phosphorus content in soil (kg/ha)", ge=0, le=300)
    K: float = Field(..., description="Potassium content in soil (kg/ha)", ge=0, le=300)
    ph: float = Field(..., description="Soil pH", ge=4.0, le=9.0)
    rainfall: float = Field(..., description="Annual rainfall (mm)", ge=0, le=3000)
    temperature: Optional[float] = Field(default=25.0, description="Temperature (°C)")
    humidity: Optional[float] = Field(default=60.0, description="Relative humidity (%)", ge=0, le=100)
    season: Optional[str] = Field(default=None, description="Cropping season (kharif/rabi/summer)")
    water_availability: Optional[str] = Field(
        default=None, description="Water availability (abundant/moderate/scarce)"
    )

    model_config = {"json_schema_extra": {
        "example": {
            "N": 80, "P": 40, "K": 40, "ph": 6.0,
            "rainfall": 200, "temperature": 26.0, "humidity": 80.0,
            "season": "kharif"
        }
    }}


class CropRecommendationResult(BaseModel):
    """Output of the crop recommendation model."""

    crop_name: str
    confidence: float = Field(..., ge=0.0, le=1.0)
    top_alternatives: List[Dict] = Field(default_factory=list)
    model_version: str
    feature_importance: Dict[str, float] = Field(default_factory=dict)
    data_note: str = ""
