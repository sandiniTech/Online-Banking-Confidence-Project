
import csv
import io

from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.participant import Participant
from app.models.session import Session as BankingSession
from app.models.task_record import TaskRecord
from app.models.banking_task import BankingTask


router = APIRouter(
    prefix="/research-export",
    tags=["Research Data Export"],
)


@router.get("/csv")
def export_research_dataset(
    db: Session = Depends(get_db),
):
    records = (
        db.query(
            Participant.participant_code,
            BankingSession.mode,
            BankingSession.started_at,
            BankingSession.completed_at,
            BankingTask.task_code,
            BankingTask.task_name,
            TaskRecord.recorded_at,
            TaskRecord.task_completion_time_sec,
            TaskRecord.error_count,
            TaskRecord.hesitation_time_sec,
            TaskRecord.help_click_count,
            TaskRecord.misclick_count,
            TaskRecord.form_correction_count,
            TaskRecord.scroll_count,
            TaskRecord.mouse_movement_distance,
            TaskRecord.mouse_direction_changes,
            TaskRecord.mouse_jitter_score,
            TaskRecord.task_completed,
            TaskRecord.confidence_label,
        )
        .join(
            BankingSession,
            TaskRecord.session_id == BankingSession.id,
        )
        .join(
            Participant,
            BankingSession.participant_id == Participant.id,
        )
        .join(
            BankingTask,
            TaskRecord.task_id == BankingTask.id,
        )
        .order_by(
            TaskRecord.recorded_at.asc(),
            Participant.participant_code.asc(),
        )
        .all()
    )

    output = io.StringIO()
    writer = csv.writer(output)

    # CSV column headers
    writer.writerow([
        "participant_code",
        "session_mode",
        "session_started_at",
        "session_completed_at",
        "task_code",
        "task_name",
        "recorded_at",
        "task_completion_time_sec",
        "error_count",
        "hesitation_time_sec",
        "help_click_count",
        "misclick_count",
        "form_correction_count",
        "scroll_count",
        "mouse_movement_distance",
        "mouse_direction_changes",
        "mouse_jitter_score",
        "task_completed",
        "confidence_label",
    ])

    # Write database records
    for record in records:
        writer.writerow(record)

    csv_content = output.getvalue()
    output.close()

    return StreamingResponse(
        iter([csv_content]),
        media_type="text/csv",
        headers={
            "Content-Disposition": (
                'attachment; filename="online_banking_research_dataset.csv"'
            )
        },
    )
