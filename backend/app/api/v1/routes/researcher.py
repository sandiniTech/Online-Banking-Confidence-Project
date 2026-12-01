from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func, Integer

from app.core.dependencies import get_current_researcher
from app.database.session import get_db
from app.models.participant import Participant
from app.models.session import Session as BankingSession
from app.models.task_record import TaskRecord
from app.models.prediction import Prediction
from app.models.banking_task import BankingTask

router = APIRouter(
    prefix="/researcher",
    tags=["Researcher"],
)


@router.get("/protected")
def protected_researcher_endpoint(
    current_researcher: str = Depends(get_current_researcher),
):
    return {
        "message": "Access granted to researcher endpoint.",
        "username": current_researcher,
        "authenticated": True,
    }


@router.get("/dashboard-stats")
def get_dashboard_stats(
    db: Session = Depends(get_db),
):
    # Total participants
    total_participants = (
        db.query(func.count(Participant.id)).scalar() or 0
    )

    # Total sessions
    total_sessions = (
        db.query(func.count(BankingSession.id)).scalar() or 0
    )

    # Training sessions
    training_sessions = (
        db.query(func.count(BankingSession.id))
        .filter(BankingSession.mode == "training")
        .scalar()
        or 0
    )

    # Prediction sessions
    prediction_sessions = (
        db.query(func.count(BankingSession.id))
        .filter(BankingSession.mode == "prediction")
        .scalar()
        or 0
    )

    # Total task records
    total_task_records = (
        db.query(func.count(TaskRecord.id)).scalar() or 0
    )

    # Completed tasks
    completed_tasks = (
        db.query(func.count(TaskRecord.id))
        .filter(TaskRecord.task_completed == True)
        .scalar()
        or 0
    )

    # Total predictions
    total_predictions = (
        db.query(func.count(Prediction.id)).scalar() or 0
    )

    # Confidence label counts from training data
    low_confidence_count = (
        db.query(func.count(TaskRecord.id))
        .filter(TaskRecord.confidence_label == "low")
        .scalar()
        or 0
    )

    medium_confidence_count = (
        db.query(func.count(TaskRecord.id))
        .filter(TaskRecord.confidence_label == "medium")
        .scalar()
        or 0
    )

    high_confidence_count = (
        db.query(func.count(TaskRecord.id))
        .filter(TaskRecord.confidence_label == "high")
        .scalar()
        or 0
    )

    total_confidence_labels = (
        low_confidence_count
        + medium_confidence_count
        + high_confidence_count
    )

    # Task completion rate
    completion_rate = (
        round((completed_tasks / total_task_records) * 100, 2)
        if total_task_records > 0
        else 0
    )

    return {
        "total_participants": total_participants,
        "total_sessions": total_sessions,
        "training_sessions": training_sessions,
        "prediction_sessions": prediction_sessions,
        "total_task_records": total_task_records,
        "completed_tasks": completed_tasks,
        "total_predictions": total_predictions,
        "completion_rate": completion_rate,
        "low_confidence_count": low_confidence_count,
        "medium_confidence_count": medium_confidence_count,
        "high_confidence_count": high_confidence_count,
        "total_confidence_labels": total_confidence_labels,
    }


# ============================================================
# NEW: ANALYTICS ENDPOINT (READ-ONLY)
# ============================================================

@router.get("/analytics")
def get_research_analytics(
    db: Session = Depends(get_db),
):
    # --------------------------------------------------------
    # Dataset summary
    # --------------------------------------------------------

    total_participants = (
        db.query(func.count(Participant.id)).scalar() or 0
    )

    total_task_attempts = (
        db.query(func.count(TaskRecord.id)).scalar() or 0
    )

    completed_tasks = (
        db.query(func.count(TaskRecord.id))
        .filter(TaskRecord.task_completed == True)
        .scalar()
        or 0
    )

    dataset_records = total_task_attempts

    # --------------------------------------------------------
    # Confidence distribution
    # Training Mode only
    # --------------------------------------------------------

    confidence_query = (
        db.query(
            TaskRecord.confidence_label,
            func.count(TaskRecord.id),
        )
        .join(
            BankingSession,
            TaskRecord.session_id == BankingSession.id,
        )
        .filter(BankingSession.mode == "training")
        .filter(TaskRecord.confidence_label.isnot(None))
        .group_by(TaskRecord.confidence_label)
        .all()
    )

    confidence_distribution = {
        "low": 0,
        "medium": 0,
        "high": 0,
    }

    for label, count in confidence_query:
        if label in confidence_distribution:
            confidence_distribution[label] = count

    # --------------------------------------------------------
    # Banking task performance
    # --------------------------------------------------------

    task_performance_query = (
        db.query(
            BankingTask.task_code,
            BankingTask.task_name,
            BankingTask.display_order,
            func.count(TaskRecord.id).label("total_attempts"),
            func.sum(
                func.cast(TaskRecord.task_completed, Integer)
            ).label("completed_attempts"),
            func.avg(
                TaskRecord.task_completion_time_sec
            ).label("avg_completion_time"),
            func.avg(
                TaskRecord.error_count
            ).label("avg_errors"),
        )
        .outerjoin(
            TaskRecord,
            TaskRecord.task_id == BankingTask.id,
        )
        .group_by(
            BankingTask.id,
            BankingTask.task_code,
            BankingTask.task_name,
            BankingTask.display_order,
        )
        .order_by(BankingTask.display_order)
        .all()
    )

    task_performance = []

    for task in task_performance_query:
        task_performance.append({
            "task_code": task.task_code,
            "task_name": task.task_name,
            "display_order": task.display_order,
            "total_attempts": task.total_attempts or 0,
            "completed_attempts": task.completed_attempts or 0,
            "average_completion_time": (
                round(float(task.avg_completion_time), 2)
                if task.avg_completion_time is not None
                else 0
            ),
            "average_errors": (
                round(float(task.avg_errors), 2)
                if task.avg_errors is not None
                else 0
            ),
        })

    # --------------------------------------------------------
    # Behavioural feature averages
    # All stored task records
    # --------------------------------------------------------

    behaviour_query = db.query(
        func.avg(
            TaskRecord.task_completion_time_sec
        ).label("task_completion_time_sec"),

        func.avg(
            TaskRecord.error_count
        ).label("error_count"),

        func.avg(
            TaskRecord.hesitation_time_sec
        ).label("hesitation_time_sec"),

        func.avg(
            TaskRecord.help_click_count
        ).label("help_click_count"),

        func.avg(
            TaskRecord.misclick_count
        ).label("misclick_count"),

        func.avg(
            TaskRecord.form_correction_count
        ).label("form_correction_count"),

        func.avg(
            TaskRecord.scroll_count
        ).label("scroll_count"),

        func.avg(
            TaskRecord.mouse_movement_distance
        ).label("mouse_movement_distance"),

        func.avg(
            TaskRecord.mouse_direction_changes
        ).label("mouse_direction_changes"),

        func.avg(
            TaskRecord.mouse_jitter_score
        ).label("mouse_jitter_score"),
    ).first()

    behavioural_averages = {}

    if behaviour_query:
        for field in behaviour_query._fields:
            value = getattr(behaviour_query, field)

            behavioural_averages[field] = (
                round(float(value), 2)
                if value is not None
                else 0
            )

    # --------------------------------------------------------
    # Return analytics data
    # --------------------------------------------------------

    return {
        "dataset_summary": {
            "total_participants": total_participants,
            "total_task_attempts": total_task_attempts,
            "completed_tasks": completed_tasks,
            "dataset_records": dataset_records,
        },

        "confidence_distribution": confidence_distribution,

        "task_performance": task_performance,

        "behavioural_averages": behavioural_averages,
    }