import uuid

from typing import TYPE_CHECKING

from sqlalchemy import String, Integer, Boolean, text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base

if TYPE_CHECKING:
    from app.models.task_record import TaskRecord


class BankingTask(Base):
    __tablename__ = "banking_tasks"

    id: Mapped[str] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4())
    )

    task_code: Mapped[str] = mapped_column(
        String(30),
        unique=True,
        nullable=False
    )

    task_name: Mapped[str] = mapped_column(
        String(100),
        nullable=False
    )

    description: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True
    )

    display_order: Mapped[int] = mapped_column(
        Integer,
        unique=True,
        nullable=False
    )

    is_active: Mapped[bool] = mapped_column(
        Boolean,
        server_default=text("1"),
        nullable=False
    )

    # Relationship to task records
    task_records: Mapped[list["TaskRecord"]] = relationship(
        "TaskRecord",
        back_populates="banking_task"
    )