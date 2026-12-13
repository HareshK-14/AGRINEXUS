from fastapi import APIRouter
from app.schemas.crop_schemas import CropRecommendationRequest, CropRecommendationResult
from app.models.crop_recommender import predict, get_or_train_model

router = APIRouter(tags=["Crop Recommendation"])


@router.post("/crop", response_model=CropRecommendationResult)
async def recommend_crop(request: CropRecommendationRequest):
    result = predict(
        N=request.N,
        P=request.P,
        K=request.K,
        ph=request.ph,
        rainfall=request.rainfall,
        temperature=request.temperature or 25.0,
        humidity=request.humidity or 60.0
    )
    return CropRecommendationResult(**result)


@router.get("/crop/model-info")
async def get_model_info():
    _, _, metrics = get_or_train_model()
    return metrics
