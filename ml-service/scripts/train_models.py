#!/usr/bin/env python
"""
Pre-train all AgriNexus AI models.
Run before starting the FastAPI server for fast first-request response.
Usage: python scripts/train_models.py
"""
import sys
import os

# Add parent directory to path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.models.crop_recommender import train_model as train_crop
from app.models.yield_estimator import train_model as train_yield


def main():
    print("=" * 70)
    print("AgriNexus AI - Training Machine Learning Models")
    print("=" * 70)

    print("\n[1/2] Training Crop Recommendation Model (Random Forest)...")
    _, _, crop_metrics = train_crop()
    print(f"  ✓ Accuracy:          {crop_metrics.get('accuracy', 0.0) * 100:.2f}%")
    print(f"  ✓ Classes (crops):    {len(crop_metrics.get('classes', []))}")
    print(f"  ✓ Training samples:   {crop_metrics.get('training_samples', 0)}")

    print("\n[2/2] Training Yield Estimation Model (Random Forest Regressor)...")
    _, _, yield_metrics = train_yield()
    print(f"  ✓ RMSE:               {yield_metrics.get('rmse', 0.0):.4f}")
    print(f"  ✓ R² Score:           {yield_metrics.get('r2', 0.0):.4f}")
    print(f"  ✓ Training samples:   {yield_metrics.get('training_samples', 0)}")

    print("\n" + "=" * 70)
    print("All models successfully trained and cached to app/trained_models/")
    print("=" * 70)


if __name__ == "__main__":
    main()
