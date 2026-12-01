
from sqlalchemy.orm import Session
from fastapi import HTTPException

from app.models.task_record import TaskRecord
from app.models.banking_task import BankingTask
from app.models.session import Session as DBSession
from app.schemas.record import TaskRecordCreate, TaskRecordResponse
from app.schemas.behaviour import TaskBehaviourMetrics
from app.schemas.common import Mode


def create_task_record(
    db: Session,
    record_data: TaskRecordCreate,
) -> TaskRecordResponse:
    # Find the session
    session = db.query(DBSession).filter(
        DBSession.id == str(record_data.session_id)
    ).first()

    if session is None:
        raise HTTPException(
            status_code=404,
            detail="Session not found",
        )

    # Find the banking task
    banking_task = db.query(BankingTask).filter(
        BankingTask.task_code == record_data.task_type.value
    ).first()

    if banking_task is None:
        raise HTTPException(
            status_code=404,
            detail="Banking task not found",
        )

    # Validate confidence rating based on session mode
    if session.mode == Mode.TRAINING.value:
        if record_data.confidence_level is None:
            raise HTTPException(
                status_code=422,
                detail="Confidence level is required in training mode",
            )
    else:
        if record_data.confidence_level is not None:
            raise HTTPException(
                status_code=422,
                detail="Confidence level must not be provided in prediction mode",
            )

    # Get behavioural metrics
    behaviour = record_data.behaviour

    # Create task record
    new_record = TaskRecord(
        session_id=session.id,
        task_id=banking_task.id,
        task_completion_time_sec=behaviour.taskCompletionTimeSec,
        error_count=behaviour.errorCount,
        hesitation_time_sec=behaviour.hesitationTimeSec,
        help_click_count=behaviour.helpClickCount,
        misclick_count=behaviour.misclickCount,
        form_correction_count=behaviour.formCorrectionCount,
        scroll_count=behaviour.scrollCount,
        mouse_movement_distance=behaviour.mouseMovementDistance,
        mouse_direction_changes=behaviour.mouseDirectionChanges,
        mouse_jitter_score=behaviour.mouseJitterScore,
        task_completed=behaviour.taskCompleted,
        confidence_label=(
            record_data.confidence_level.value
            if record_data.confidence_level is not None
            else None
        ),
    )

    try:
        db.add(new_record)
        db.commit()
        db.refresh(new_record)
    except Exception:
        db.rollback()
        raise

    # Build the API response from the saved database record
    return TaskRecordResponse(
        id=new_record.id,
        session_id=new_record.session_id,
        task_type=banking_task.task_code,
        mode=session.mode,
        behaviour=TaskBehaviourMetrics(
            taskCompletionTimeSec=new_record.task_completion_time_sec,
            errorCount=new_record.error_count,
            hesitationTimeSec=new_record.hesitation_time_sec,
            helpClickCount=new_record.help_click_count,
            misclickCount=new_record.misclick_count,
            formCorrectionCount=new_record.form_correction_count,
            scrollCount=new_record.scroll_count,
            mouseMovementDistance=new_record.mouse_movement_distance,
            mouseDirectionChanges=new_record.mouse_direction_changes,
            mouseJitterScore=new_record.mouse_jitter_score,
            taskCompleted=new_record.task_completed,
        ),
        confidence_level=new_record.confidence_label,
    )
