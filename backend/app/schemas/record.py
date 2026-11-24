from typing import Optional
from uuid import UUID

from app.schemas.common import BaseSchema, Mode, ConfidenceLevel
from app.schemas.task import TaskType
from app.schemas.behaviour import TaskBehaviourMetrics


class TaskRecordCreate(BaseSchema):
    session_id: UUID
    task_type: TaskType
    behaviour: TaskBehaviourMetrics
    confidence_level: Optional[ConfidenceLevel] = None


class TaskRecordResponse(BaseSchema):
    id: UUID
    session_id: UUID
    task_type: TaskType
    mode: Mode
    behaviour: TaskBehaviourMetrics
    confidence_level: Optional[ConfidenceLevel] = None