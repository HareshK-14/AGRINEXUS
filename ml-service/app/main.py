import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import crop_recommend, yield_predict, allocation, health, agri_vision

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="AgriNexus AI ML Service",
    version="1.0.0",
    description=(
        "Machine Learning microservice for AgriNexus AI platform. "
        "Provides crop recommendation, yield estimation, and buyer allocation optimisation."
    ),
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)

app.include_router(health.router)
app.include_router(crop_recommend.router, prefix="/recommend")
app.include_router(yield_predict.router, prefix="/predict")
app.include_router(allocation.router, prefix="/optimize")
app.include_router(agri_vision.router, prefix="/agri-vision")


@app.on_event("startup")
async def _startup():
    """Pre-load / pre-train all models on startup so first requests are fast."""
    logger.info("AgriNexus ML Service starting up — loading models…")
    try:
        from app.models.crop_recommender import get_or_train_model as load_crop
        from app.models.yield_estimator import get_or_train_model as load_yield
        load_crop()
        load_yield()
        logger.info("All models ready.")
    except Exception as exc:
        logger.warning(f"Model pre-load failed (will train on first request): {exc}")
