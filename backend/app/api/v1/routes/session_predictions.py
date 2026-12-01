from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import UUID

from app.database.session import get_db
from app.models.session import Session as DBSession
from app.schemas.prediction import SavedPredictionResponse
from app.services.prediction_retrieval_service import get_session_predictions

router = APIRouter(
    prefix="/sessions",
    tags=["Session Predictions"],
)


@router.get("/{session_id}/predictions", response_model=list[SavedPredictionResponse])
def get_predictions_for_session(
    session_id: UUID,
    db: Session = Depends(get_db),
):
    session = db.query(DBSession).filter(DBSession.id == str(session_id)).first()

    if session is None:
        raise HTTPException(status_code=404, detail="Session not found")

    if session.mode != "prediction":
        raise HTTPException(
            status_code=400,
            detail="Predictions are only available for prediction mode sessions",
        )

    return get_session_predictions(db=db, session_id=str(session_id))