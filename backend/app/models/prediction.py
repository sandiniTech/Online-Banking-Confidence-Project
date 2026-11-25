import uuid

from typing import TYPE_CHECKING

from sqlalchemy import (
    String,
    DateTime,
    ForeignKey,
    Enum,
    Double,
    JSON,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base

if TYPE_CHECKING:
    from app.models.task_record import TaskRecord


class Prediction(Base):
    __tablename__ = "predictions"

    id: Mapped[str] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4())
    )

    task_record_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("task_records.id", ondelete="CASCADE"),
        unique=True,
        nullable=False
    )

    predicted_confidence: Mapped[str] = mapped_column(
        Enum("low", "medium", "high", name="predicted_confidence_level"),
        nullable=False
    )

    prediction_probability: Mapped[float] = mapped_column(
        Double,
        nullable=False
    )

    class_probabilities: Mapped[dict] = mapped_column(
        JSON,
        nullable=False
    )

    explanation: Mapped[dict | None] = mapped_column(
        JSON,
        nullable=True
    )

    recommendations: Mapped[dict | None] = mapped_column(
        JSON,
        nullable=True
    )

    model_version: Mapped[str | None] = mapped_column(
        String(50),
        nullable=True
    )

    created_at: Mapped[DateTime] = mapped_column(
        DateTime,
        server_default=func.current_timestamp(),
        nullable=False
    )

    # Relationship to task record
    task_record: Mapped["TaskRecord"] = relationship(
        "TaskRecord",
        back_populates="prediction"
    )