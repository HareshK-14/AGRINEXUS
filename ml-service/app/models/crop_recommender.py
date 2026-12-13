"""
Crop Recommendation Model
=========================
Uses a Random Forest classifier trained on a representative synthetic dataset
of Tamil Nadu crop requirements (N, P, K, temperature, humidity, pH, rainfall → crop).

Model version : 1.0.0
Data source   : Synthetic representative data based on Tamil Nadu Agriculture
                Department nutrient and agro-climatic recommendations.
                NOT real soil-test or field-trial data.

⚠  DEMO NOTICE: Predictions are illustrative. Always verify with certified
   agronomists or local Krishi Vigyan Kendra before making planting decisions.
"""
from __future__ import annotations

import logging
import os
from typing import Dict, List, Tuple

import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Paths
# ---------------------------------------------------------------------------
_BASE = os.path.dirname(__file__)
MODEL_PATH   = os.path.join(_BASE, "..", "trained_models", "crop_recommender.joblib")
ENCODER_PATH = os.path.join(_BASE, "..", "trained_models", "crop_label_encoder.joblib")
METRICS_PATH = os.path.join(_BASE, "..", "trained_models", "crop_metrics.joblib")

MODEL_VERSION = "1.0.0"

# ---------------------------------------------------------------------------
# Embedded synthetic dataset
# ---------------------------------------------------------------------------
# Columns: N, P, K (kg/ha), temperature (°C), humidity (%), pH, rainfall (mm), crop
# Each crop has ≥ 5 representative rows covering normal variation in Tamil Nadu conditions.

CROP_DATA: Dict[str, List] = {
    "crop": [
        # rice (wet, heavy rainfall, moderate N)
        "rice", "rice", "rice", "rice", "rice", "rice",
        # maize (moderate N, well-drained)
        "maize", "maize", "maize", "maize", "maize",
        # groundnut (low N, high P, well-drained sandy loam)
        "groundnut", "groundnut", "groundnut", "groundnut", "groundnut",
        # sugarcane (high N, high K, high rainfall)
        "sugarcane", "sugarcane", "sugarcane", "sugarcane", "sugarcane",
        # cotton (moderate N, lower humidity)
        "cotton", "cotton", "cotton", "cotton", "cotton",
        # banana (high N & K, humid)
        "banana", "banana", "banana", "banana", "banana",
        # tomato (moderate N, lower rainfall)
        "tomato", "tomato", "tomato", "tomato", "tomato",
        # onion (moderate N, dry)
        "onion", "onion", "onion", "onion",
        # turmeric (high N, humid, high rainfall)
        "turmeric", "turmeric", "turmeric", "turmeric",
        # chilli (moderate N, moderate rainfall)
        "chilli", "chilli", "chilli", "chilli",
        # blackgram (low N, pulses fix N)
        "blackgram", "blackgram", "blackgram", "blackgram",
        # greengram
        "greengram", "greengram", "greengram", "greengram",
        # sunflower
        "sunflower", "sunflower", "sunflower", "sunflower",
        # sorghum (drought-tolerant)
        "sorghum", "sorghum", "sorghum", "sorghum",
    ],
    "N": [
        80, 90, 85, 75, 95, 88,
        70, 65, 75, 60, 72,
        25, 30, 20, 35, 28,
        100, 110, 95, 105, 108,
        60, 55, 65, 50, 62,
        100, 90, 110, 85, 95,
        80, 75, 85, 70, 78,
        50, 45, 55, 52,
        80, 85, 75, 82,
        60, 65, 55, 62,
        20, 25, 15, 22,
        18, 22, 15, 20,
        40, 45, 35, 42,
        40, 45, 35, 38,
    ],
    "P": [
        40, 45, 38, 42, 50, 44,
        35, 30, 40, 28, 33,
        50, 55, 45, 60, 52,
        30, 25, 35, 28, 32,
        30, 25, 35, 20, 28,
        50, 45, 55, 40, 48,
        40, 35, 45, 30, 38,
        40, 35, 45, 42,
        60, 65, 55, 62,
        30, 35, 25, 32,
        60, 65, 55, 62,
        55, 60, 50, 58,
        30, 35, 25, 32,
        25, 30, 20, 28,
    ],
    "K": [
        40, 45, 38, 42, 50, 44,
        40, 35, 45, 30, 38,
        30, 35, 25, 40, 32,
        50, 45, 55, 48, 52,
        40, 35, 45, 30, 38,
        60, 55, 65, 50, 58,
        40, 35, 45, 30, 38,
        50, 45, 55, 52,
        40, 45, 35, 42,
        50, 55, 45, 52,
        30, 35, 25, 32,
        20, 25, 15, 22,
        35, 40, 30, 38,
        40, 45, 35, 42,
    ],
    "temperature": [
        25, 26, 24, 27, 25, 26,
        25, 24, 26, 23, 25,
        28, 29, 27, 30, 29,
        30, 31, 29, 32, 30,
        30, 29, 31, 28, 30,
        27, 26, 28, 25, 27,
        25, 24, 26, 23, 25,
        24, 23, 25, 24,
        28, 27, 29, 28,
        27, 26, 28, 27,
        27, 26, 28, 27,
        27, 26, 28, 27,
        27, 26, 28, 27,
        28, 27, 29, 28,
    ],
    "humidity": [
        80, 82, 78, 85, 80, 83,
        65, 60, 70, 55, 63,
        50, 55, 45, 60, 52,
        70, 75, 65, 72, 71,
        55, 50, 60, 45, 53,
        80, 78, 82, 75, 79,
        70, 65, 75, 60, 68,
        65, 60, 70, 63,
        75, 78, 72, 76,
        65, 68, 62, 66,
        65, 68, 62, 66,
        65, 68, 62, 66,
        55, 58, 52, 56,
        50, 52, 48, 51,
    ],
    "ph": [
        6.0, 6.2, 5.8, 6.5, 6.0, 6.1,
        6.5, 6.2, 6.8, 6.0, 6.4,
        6.5, 6.8, 6.2, 7.0, 6.6,
        6.8, 7.0, 6.5, 7.2, 6.9,
        7.0, 6.8, 7.2, 6.5, 6.9,
        6.5, 6.2, 6.8, 6.0, 6.4,
        6.5, 6.2, 6.8, 6.0, 6.4,
        6.5, 6.2, 6.8, 6.5,
        6.5, 6.8, 6.2, 6.6,
        6.5, 6.8, 6.2, 6.6,
        6.8, 7.0, 6.5, 6.9,
        6.8, 7.0, 6.5, 6.9,
        6.5, 6.8, 6.2, 6.6,
        7.0, 7.2, 6.8, 7.0,
    ],
    "rainfall": [
        200, 220, 180, 250, 210, 205,
        100, 90, 110, 80, 95,
        50, 60, 40, 70, 55,
        150, 160, 140, 155, 152,
        80, 70, 90, 60, 75,
        120, 110, 130, 100, 115,
        75, 65, 85, 55, 70,
        65, 55, 75, 68,
        150, 160, 140, 155,
        120, 130, 110, 122,
        60, 70, 50, 62,
        60, 70, 50, 62,
        60, 70, 50, 62,
        45, 55, 35, 48,
    ],
}

FEATURE_COLS = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]

DATA_NOTE = (
    "DEMO: This model is trained on synthetic representative data based on Tamil Nadu "
    "Agriculture Department recommendations — NOT real soil-test or field-trial measurements. "
    "Predictions are illustrative. Consult a certified agronomist or local KVK before "
    "making planting decisions."
)


# ---------------------------------------------------------------------------
# Training
# ---------------------------------------------------------------------------

def train_model() -> Tuple[RandomForestClassifier, LabelEncoder, Dict]:
    """Train Random Forest crop recommendation model on the embedded dataset."""
    logger.info("Training crop recommendation model…")
    df = pd.DataFrame(CROP_DATA)

    X = df[FEATURE_COLS].values
    le = LabelEncoder()
    y = le.fit_transform(df["crop"].values)

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.25, random_state=42
    )

    clf = RandomForestClassifier(
        n_estimators=200,
        max_depth=12,
        min_samples_leaf=1,
        random_state=42,
        class_weight="balanced",
        n_jobs=-1,
    )
    clf.fit(X_train, y_train)

    y_pred = clf.predict(X_test)
    acc = float(accuracy_score(y_test, y_pred))

    importance = {
        col: round(float(v), 6)
        for col, v in zip(FEATURE_COLS, clf.feature_importances_)
    }

    metrics: Dict = {
        "accuracy": round(acc, 4),
        "training_samples": int(len(X_train)),
        "test_samples": int(len(X_test)),
        "feature_importance": importance,
        "model_version": MODEL_VERSION,
        "data_source": "Synthetic representative dataset — Tamil Nadu crop requirements",
        "data_note": DATA_NOTE,
        "n_classes": int(len(le.classes_)),
        "classes": le.classes_.tolist(),
    }

    os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)
    joblib.dump(clf, MODEL_PATH)
    joblib.dump(le, ENCODER_PATH)
    joblib.dump(metrics, METRICS_PATH)
    logger.info(f"Crop model trained — accuracy: {acc:.4f}, classes: {le.classes_.tolist()}")
    return clf, le, metrics


def get_or_train_model() -> Tuple[RandomForestClassifier, LabelEncoder, Dict]:
    """Return cached model or train a new one."""
    if (
        os.path.exists(MODEL_PATH)
        and os.path.exists(ENCODER_PATH)
        and os.path.exists(METRICS_PATH)
    ):
        try:
            clf = joblib.load(MODEL_PATH)
            le = joblib.load(ENCODER_PATH)
            metrics = joblib.load(METRICS_PATH)
            logger.info(f"Loaded crop recommendation model v{MODEL_VERSION}")
            return clf, le, metrics
        except Exception as exc:
            logger.warning(f"Failed to load saved model ({exc}); retraining…")
    return train_model()


# ---------------------------------------------------------------------------
# Inference
# ---------------------------------------------------------------------------

def predict(
    N: float,
    P: float,
    K: float,
    ph: float,
    rainfall: float,
    temperature: float = 25.0,
    humidity: float = 60.0,
) -> Dict:
    """
    Predict the best crop for given soil / climate conditions.

    Returns
    -------
    dict with keys: crop_name, confidence, top_alternatives, model_version,
                    feature_importance, data_note
    """
    clf, le, metrics = get_or_train_model()

    features = np.array([[N, P, K, temperature, humidity, ph, rainfall]])
    proba = clf.predict_proba(features)[0]

    top_indices = np.argsort(proba)[::-1][:5]
    top_crops = [
        {"crop_name": str(le.classes_[i]), "confidence": round(float(proba[i]), 4)}
        for i in top_indices
        if float(proba[i]) > 0.01
    ]

    if not top_crops:
        top_crops = [{"crop_name": "rice", "confidence": 0.5}]

    return {
        "crop_name": top_crops[0]["crop_name"],
        "confidence": top_crops[0]["confidence"],
        "top_alternatives": top_crops[1:4],
        "model_version": MODEL_VERSION,
        "feature_importance": metrics.get("feature_importance", {}),
        "data_note": metrics.get("data_note", DATA_NOTE),
    }
