import uuid

from typing import TYPE_CHECKING

from sqlalchemy import (
    String,
    DateTime,
    ForeignKey,
    Integer,
    Double,
    Boolean,
    Enum,
    UniqueConstraint,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base

if TYPE_CHECKING:
    from app.models.session import Session
    from app.models.banking_task import BankingTask
    from app.models.prediction import Prediction


class TaskRecord(Base):
    __tablename__ = "task_records"

    __table_args__ = (
        UniqueConstraint(
            "session_id",
            "task_id",
            name="uq_session_task"
        ),
    )

    id: Mapped[str] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4())
    )

    session_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("sessions.id", ondelete="RESTRICT"),
        nullable=False
    )

    task_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("banking_tasks.id", ondelete="RESTRICT"),
        nullable=False
    )

    recorded_at: Mapped[DateTime] = mapped_column(
        DateTime,
        server_default=func.current_timestamp(),
        nullable=False
    )

    task_completion_time_sec: Mapped[float] = mapped_column(
        Double,
        nullable=False
    )

    error_count: Mapped[int] = mapped_column(
        Integer,
        nullable=False
    )

    hesitation_time_sec: Mapped[float] = mapped_column(
        Double,
        nullable=False
    )

    help_click_count: Mapped[int] = mapped_column(
        Integer,
        nullable=False
    )

    misclick_count: Mapped[int] = mapped_column(
        Integer,
    nullable=False
    )

    form_correction_count: Mapped[int] = mapped_column(
        Integer,
           nullable=False
    )

    scroll_count: Mapped[int] = mapped_column(
        Integer,
        nullable=False
    )

    mouse_movement_distance: Mapped[float] = mapped_column(
        Double,
        nullable=False
    )

    mouse_direction_changes: Mapped[int] = mapped_column(
        Integer,
       nullable=False
    )

    mouse_jitter_score: Mapped[float] = mapped_column(
        Double,
        nullable=False
    )

    task_completed: Mapped[bool] = mapped_column(
        Boolean,
       nullable=False
    )

    confidence_label: Mapped[str | None] = mapped_column(
        Enum("low", "medium", "high", name="confidence_level"),
        nullable=True
    )

    # Relationship to session
    session: Mapped["Session"] = relationship(
        "Session",
        back_populates="task_records"
    )

    # Relationship to banking task
    banking_task: Mapped["BankingTask"] = relationship(
        "BankingTask",
        back_populates="task_records"
    )

    # Relationship to prediction
    prediction: Mapped["Prediction | None"] = relationship(
        "Prediction",
        back_populates="task_record",
        uselist=False
    )