from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.schemas.session import SessionCreate, SessionResponse
from app.services.session_service import create_session

router = APIRouter()


@router.post("/sessions", response_model=SessionResponse)
def create_new_session(
    session_data: SessionCreate,
    db: Session = Depends(get_db),
):
    new_session = create_session(
        db=db,
        participant_code=session_data.participant_id,
        mode=session_data.mode,
    )

    return new_session