from fastapi import APIRouter

router = APIRouter(tags=["Health & Status"])


@router.get("/health")
async def health_check():
    return {
        "status": "UP",
        "service": "AgriNexus AI - Machine Learning Microservice",
        "version": "1.0.0"
    }


@router.get("/health/models")
async def model_status():
    from app.models.crop_recommender import get_or_train_model as get_crop
    from app.models.yield_estimator import get_or_train_model as get_yield

    _, _, crop_metrics = get_crop()
    _, _, yield_metrics = get_yield()

    return {
        "models": {
            "crop_recommendation": crop_metrics,
            "yield_estimation": yield_metrics,
            "buyer_allocation": {
                "method": "Linear Programming (OR-Tools) with Greedy Fallback",
                "version": "1.0.0"
            }
        }
    }
