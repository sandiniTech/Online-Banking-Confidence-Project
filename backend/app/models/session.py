import uuid

from typing import TYPE_CHECKING

from sqlalchemy import String, DateTime, ForeignKey, Enum, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base

if TYPE_CHECKING:
    from app.models.participant import Participant
    from app.models.task_record import TaskRecord


class Session(Base):
    __tablename__ = "sessions"

    id: Mapped[str] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4())
    )

    participant_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("participants.id", ondelete="RESTRICT"),
        nullable=False
    )

    mode: Mapped[str] = mapped_column(
        Enum("training", "prediction", name="session_mode"),
        nullable=False
    )

    started_at: Mapped[DateTime] = mapped_column(
        DateTime,
        server_default=func.current_timestamp(),
        nullable=False
    )

    completed_at: Mapped[DateTime | None] = mapped_column(
        DateTime,
        nullable=True
    )

    # Relationship to participant
    participant: Mapped["Participant"] = relationship(
        "Participant",
        back_populates="sessions"
    )

    # Relationship to task records
    task_records: Mapped[list["TaskRecord"]] = relationship(
        "TaskRecord",
        back_populates="session"
    )