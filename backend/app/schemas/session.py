from datetime import datetime
from typing import Optional
from uuid import UUID

from app.schemas.common import BaseSchema, Mode


class SessionCreate(BaseSchema):
    participant_id: str
    mode: Mode


class SessionResponse(BaseSchema):
    id: UUID
    participant_id: str
    mode: Mode
    started_at: datetime
    completed_at: Optional[datetime] = None