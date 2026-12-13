"""
Yield Estimation Model
Uses Random Forest Regressor trained on representative Tamil Nadu crop yield data.
Features: crop (encoded), area_acres, soil_ph, season (encoded), rainfall_mm, irrigated (0/1)
Target: yield_quintals_per_acre
Model version: 1.0.0
"""
from __future__ import annotations

import logging
import os
from typing import Any, Dict, Tuple

import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import mean_squared_error, r2_score
from sklearn.model_selection import train_test_split

logger = logging.getLogger(__name__)

MODEL_PATH = os.path.join(os.path.dirname(__file__), "..", "trained_models", "yield_estimator.joblib")
ENCODER_PATH = os.path.join(os.path.dirname(__file__), "..", "trained_models", "yield_encoders.joblib")
METRICS_PATH = os.path.join(os.path.dirname(__file__), "..", "trained_models", "yield_metrics.joblib")

MODEL_VERSION = "1.0.0"

# Representative Tamil Nadu yield data
# Base yields: rice (20-30), maize (20-25), sugarcane (350-450), cotton (8-14), groundnut (10-15),
# banana (150-200), tomato (90-130), onion (60-90), turmeric (20-28), chilli (8-14)
YIELD_DATA = {
    "crop": [
        "rice", "rice", "rice", "rice", "rice", "rice",
        "maize", "maize", "maize", "maize", "maize",
        "sugarcane", "sugarcane", "sugarcane", "sugarcane",
        "cotton", "cotton", "cotton", "cotton",
        "groundnut", "groundnut", "groundnut", "groundnut",
        "banana", "banana", "banana", "banana",
        "tomato", "tomato", "tomato", "tomato",
        "onion", "onion", "onion", "onion",
        "turmeric", "turmeric", "turmeric", "turmeric",
        "chilli", "chilli", "chilli", "chilli",
        "blackgram", "blackgram", "blackgram",
        "greengram", "greengram", "greengram"
    ],
    "soil_ph": [
        6.0, 6.5, 7.0, 5.8, 6.2, 6.8,
        6.5, 6.8, 7.0, 6.0, 6.2,
        6.5, 7.0, 6.8, 7.2,
        6.5, 7.0, 7.5, 6.8,
        6.2, 6.5, 6.8, 7.0,
        6.5, 6.8, 7.0, 6.2,
        6.0, 6.5, 6.8, 6.2,
        6.2, 6.5, 6.8, 7.0,
        6.0, 6.5, 6.8, 7.0,
        6.5, 7.0, 6.8, 7.2,
        6.5, 6.8, 7.0,
        6.5, 6.8, 7.0
    ],
    "season": [
        "kharif", "kharif", "rabi", "kharif", "rabi", "kharif",
        "kharif", "rabi", "kharif", "rabi", "kharif",
        "annual", "annual", "annual", "annual",
        "kharif", "kharif", "kharif", "kharif",
        "kharif", "rabi", "kharif", "rabi",
        "annual", "annual", "annual", "annual",
        "rabi", "rabi", "kharif", "rabi",
        "rabi", "rabi", "kharif", "rabi",
        "kharif", "kharif", "kharif", "kharif",
        "kharif", "kharif", "rabi", "kharif",
        "rabi", "rabi", "kharif",
        "rabi", "rabi", "kharif"
    ],
    "rainfall_mm": [
        200, 220, 150, 180, 140, 210,
        100, 80, 120, 90, 110,
        160, 180, 150, 170,
        80, 70, 90, 85,
        60, 50, 70, 55,
        180, 200, 170, 190,
        70, 60, 80, 65,
        50, 45, 60, 55,
        140, 150, 130, 160,
        90, 85, 95, 80,
        50, 45, 55,
        50, 45, 55
    ],
    "irrigated": [
        1, 1, 1, 0, 1, 1,
        1, 1, 1, 0, 1,
        1, 1, 1, 1,
        1, 0, 1, 1,
        1, 1, 0, 1,
        1, 1, 1, 1,
        1, 1, 1, 1,
        1, 1, 1, 1,
        1, 1, 1, 1,
        1, 1, 1, 1,
        1, 0, 1,
        1, 0, 1
    ],
    "yield_per_acre": [
        25.0, 27.5, 23.0, 18.0, 24.0, 26.0,
        22.0, 20.0, 24.0, 16.5, 22.5,
        420.0, 450.0, 390.0, 410.0,
        12.0, 8.5, 13.0, 11.5,
        13.0, 11.5, 9.0, 12.5,
        180.0, 195.0, 170.0, 185.0,
        115.0, 125.0, 105.0, 118.0,
        80.0, 85.0, 72.0, 78.0,
        24.0, 26.0, 22.5, 25.0,
        11.0, 10.5, 12.0, 9.5,
        7.0, 5.5, 7.5,
        6.5, 5.0, 6.8
    ]
}


def get_or_train_model():
    """Load cached model or train a new one."""
    if os.path.exists(MODEL_PATH) and os.path.exists(ENCODER_PATH):
        try:
            model = joblib.load(MODEL_PATH)
            encoders = joblib.load(ENCODER_PATH)
            metrics = joblib.load(METRICS_PATH) if os.path.exists(METRICS_PATH) else {}
            logger.info(f"Loaded yield estimation model v{MODEL_VERSION}")
            return model, encoders, metrics
        except Exception as e:
            logger.warning(f"Failed to load cached model: {e}. Retraining...")
    return train_model()


def train_model():
    """Train Random Forest yield regression model."""
    logger.info("Training yield estimation model...")
    df = pd.DataFrame(YIELD_DATA)

    crop_le = LabelEncoder()
    season_le = LabelEncoder()

    df["crop_enc"] = crop_le.fit_transform(df["crop"].str.lower())
    df["season_enc"] = season_le.fit_transform(df["season"].str.lower())

    feature_cols = ["crop_enc", "soil_ph", "season_enc", "rainfall_mm", "irrigated"]
    X = df[feature_cols].values
    y = df["yield_per_acre"].values

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    model = RandomForestRegressor(n_estimators=100, max_depth=8, random_state=42)
    model.fit(X_train, y_train)

    y_pred = model.predict(X_test)
    rmse = float(np.sqrt(mean_squared_error(y_test, y_pred)))
    r2 = float(r2_score(y_test, y_pred))

    encoders = {"crop": crop_le, "season": season_le}
    importance = dict(zip(feature_cols, model.feature_importances_.tolist()))

    metrics = {
        "rmse": round(rmse, 4),
        "r2": round(r2, 4),
        "training_samples": len(X_train),
        "test_samples": len(X_test),
        "feature_importance": importance,
        "model_version": MODEL_VERSION,
        "data_source": "Representative Tamil Nadu agricultural production guidelines",
        "data_note": "DEMO: Model trained on representative regional data. Predictions are indicative."
    }

    os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)
    joblib.dump(model, MODEL_PATH)
    joblib.dump(encoders, ENCODER_PATH)
    joblib.dump(metrics, METRICS_PATH)

    logger.info(f"Yield model trained. RMSE: {rmse:.4f}, R2: {r2:.4f}")
    return model, encoders, metrics


def predict_yield(
    crop_name: str,
    area_acres: float,
    soil_ph: float = 6.5,
    season: str = "kharif",
    rainfall_mm: float = 100.0,
    irrigated: bool = True
) -> Dict[str, Any]:
    """Predict crop yield given farm parameters."""
    model, encoders, metrics = get_or_train_model()

    crop_clean = crop_name.lower().split()[0].replace("(", "").replace(")", "")
    if crop_clean not in encoders["crop"].classes_:
        # Fallback to closest known crop or first
        crop_enc = 0
    else:
        crop_enc = int(encoders["crop"].transform([crop_clean])[0])

    season_clean = season.lower().strip()
    if season_clean not in encoders["season"].classes_:
        season_enc = 0
    else:
        season_enc = int(encoders["season"].transform([season_clean])[0])

    features = np.array([[crop_enc, soil_ph, season_enc, rainfall_mm, 1 if irrigated else 0]])
    yield_per_acre = float(model.predict(features)[0])

    total_yield = yield_per_acre * area_acres
    conf_low = round(total_yield * 0.85, 2)
    conf_high = round(total_yield * 1.15, 2)

    return {
        "predicted_yield": round(total_yield, 2),
        "yield_unit": "quintals",
        "yield_per_acre": round(yield_per_acre, 2),
        "confidence_low": conf_low,
        "confidence_high": conf_high,
        "model_version": MODEL_VERSION,
        "feature_importance": metrics.get("feature_importance", {}),
        "data_note": metrics.get("data_note", "")
    }
