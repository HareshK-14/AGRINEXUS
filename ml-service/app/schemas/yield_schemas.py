from __future__ import annotations

from typing import Dict, List, Optional
from pydantic import BaseModel, Field


class YieldPredictionRequest(BaseModel):
    """Input payload for yield estimation."""

    crop_name: str = Field(..., description="Name of the crop (e.g. rice, maize)")
    area_acres: float = Field(..., description="Cultivated area in acres", gt=0, le=10_000)
    soil_ph: Optional[float] = Field(default=6.5, description="Soil pH", ge=4.0, le=9.0)
    season: str = Field(..., description="Cropping season (kharif/rabi/summer/annual)")
    rainfall_mm: Optional[float] = Field(default=100.0, description="Seasonal rainfall (mm)", ge=0)
    irrigated: bool = Field(default=True, description="Whether crop is irrigated")
    district: Optional[str] = Field(default=None, description="Tamil Nadu district name")

    model_config = {"json_schema_extra": {
        "example": {
            "crop_name": "rice", "area_acres": 5.0, "soil_ph": 6.2,
            "season": "kharif", "rainfall_mm": 180.0, "irrigated": True,
            "district": "Thanjavur"
        }
    }}


class YieldPredictionResult(BaseModel):
    """Output of the yield estimation model."""

    predicted_yield: float = Field(..., description="Total predicted yield (quintals)")
    yield_unit: str = Field(default="quintals/acre", description="Unit of yield measure")
    yield_per_acre: float = Field(..., description="Yield per acre (quintals/acre)")
    confidence_low: float = Field(..., description="Lower 95 % confidence bound (quintals)")
    confidence_high: float = Field(..., description="Upper 95 % confidence bound (quintals)")
    model_version: str
    feature_importance: Dict[str, float] = Field(default_factory=dict)
    data_note: str = ""
