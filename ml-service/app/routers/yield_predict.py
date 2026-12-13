from fastapi import APIRouter
from app.schemas.yield_schemas import YieldPredictionRequest, YieldPredictionResult
from app.models.yield_estimator import predict_yield, get_or_train_model

router = APIRouter(tags=["Yield Estimation"])


@router.post("/yield", response_model=YieldPredictionResult)
async def estimate_yield(request: YieldPredictionRequest):
    result = predict_yield(
        crop_name=request.crop_name,
        area_acres=request.area_acres,
        soil_ph=request.soil_ph or 6.5,
        season=request.season,
        rainfall_mm=request.rainfall_mm or 100.0,
        irrigated=request.irrigated
    )
    return YieldPredictionResult(**result)


@router.get("/yield/model-info")
async def get_model_info():
    _, _, metrics = get_or_train_model()
    return metrics
