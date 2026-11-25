from sqlalchemy.orm import Session
from fastapi import HTTPException

from app.models.participant import Participant
from app.models.session import Session as DBSession
from app.schemas.common import Mode


def create_session(db: Session, participant_code: str, mode: Mode) -> DBSession:
    # Find the participant using their participant code
    participant = db.query(Participant).filter(
        Participant.participant_code == participant_code
    ).first()

    if participant is None:
        raise HTTPException(
            status_code=404,
            detail="Participant not found",
        )

    # Create a new session linked to the participant
    new_session = DBSession(
        participant_id=participant.id,
        mode=mode.value,
    )

    try:
        db.add(new_session)
        db.commit()
        db.refresh(new_session)
    except Exception:
        db.rollback()
        raise

    return new_session