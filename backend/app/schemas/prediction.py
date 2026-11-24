
from typing import Dict

from pydantic import Field

from app.schemas.common import BaseSchema, ConfidenceLevel
from app.schemas.task import TaskType
from app.schemas.behaviour import TaskBehaviourMetrics


class PredictionRequest(BaseSchema):
    task_type: TaskType
    behaviour: TaskBehaviourMetrics


class PredictionResponse(BaseSchema):
    task_type: TaskType
    predicted_confidence: ConfidenceLevel
    prediction_probability: float = Field(ge=0, le=1)
    class_probabilities: Dict[str, float]
