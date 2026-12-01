from fastapi import APIRouter

from app.api.v1.routes.health import router as health_router
from app.api.v1.routes.researcher import router as researcher_router
from app.api.v1.routes.session import router as session_router
from app.api.v1.routes.record import router as record_router
from app.api.v1.routes.prediction import router as prediction_router
from app.api.v1.routes.session_predictions import router as session_predictions_router
from app.api.v1.routes.research_export import router as research_export_router

api_router = APIRouter()

api_router.include_router(health_router)
api_router.include_router(researcher_router)
api_router.include_router(session_router)
api_router.include_router(record_router)
api_router.include_router(prediction_router)
api_router.include_router(session_predictions_router)
api_router.include_router(research_export_router)