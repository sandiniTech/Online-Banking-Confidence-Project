from pydantic import Field

from app.schemas.common import BaseSchema


class TaskBehaviourMetrics(BaseSchema):
    taskCompletionTimeSec: float = Field(ge=0)
    errorCount: int = Field(ge=0)
    hesitationTimeSec: float = Field(ge=0)
    helpClickCount: int = Field(ge=0)
    misclickCount: int = Field(ge=0)
    formCorrectionCount: int = Field(ge=0)
    scrollCount: int = Field(ge=0)
    mouseMovementDistance: float = Field(ge=0)
    mouseDirectionChanges: int = Field(ge=0)
    mouseJitterScore: float = Field(ge=0, le=1)
    taskCompleted: bool