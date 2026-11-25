
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.schemas.record import TaskRecordCreate, TaskRecordResponse
from app.services.record_service import create_task_record


router = APIRouter(
    prefix="/records",
    tags=["Task Records"],
)


@router.post("/", response_model=TaskRecordResponse)
def submit_task_record(
    record_data: TaskRecordCreate,
    db: Session = Depends(get_db),
):
    return create_task_record(db, record_data)
