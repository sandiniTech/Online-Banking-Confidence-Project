from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.schemas.prediction import PredictionRequest, PredictionResponse
from app.services.prediction_record_service import create_prediction_record

router = APIRouter(
    prefix="/prediction",
    tags=["Prediction"],
)


@router.post("/", response_model=PredictionResponse)
def predict_task_confidence(
    request: PredictionRequest,
    db: Session = Depends(get_db),
):
    return create_prediction_record(
        db=db,
        request_data=request,
    )