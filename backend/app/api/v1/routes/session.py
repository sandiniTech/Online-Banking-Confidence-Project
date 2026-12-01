
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.schemas.session import SessionCreate, SessionResponse
from app.services.session_service import create_session
from app.models.participant import Participant
from app.models.session import Session as DBSession

router = APIRouter()


# --------------------------------------------------
# EXISTING: Create a session (preserved)
# --------------------------------------------------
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


# --------------------------------------------------
# NEW: Get all participants (read-only)
# --------------------------------------------------
@router.get("/participants")
def get_all_participants(
    db: Session = Depends(get_db),
):
    participants = (
        db.query(Participant)
        .order_by(Participant.created_at.asc())
        .all()
    )

    return [
        {
            "id": participant.id,
            "participant_code": participant.participant_code,
            "created_at": participant.created_at,
        }
        for participant in participants
    ]


# --------------------------------------------------
# NEW: Get sessions belonging to a participant
# (read-only)
# --------------------------------------------------
@router.get(
    "/participants/{participant_id}/sessions",
    response_model=list[SessionResponse],
)
def get_participant_sessions(
    participant_id: str,
    db: Session = Depends(get_db),
):
    participant = (
        db.query(Participant)
        .filter(Participant.id == participant_id)
        .first()
    )

    if participant is None:
        raise HTTPException(
            status_code=404,
            detail="Participant not found",
        )

    sessions = (
        db.query(DBSession)
        .filter(DBSession.participant_id == participant_id)
        .order_by(DBSession.started_at.desc())
        .all()
    )

    return sessions
