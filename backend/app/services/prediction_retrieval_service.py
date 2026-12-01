from sqlalchemy.orm import Session

from app.models.task_record import TaskRecord
from app.models.banking_task import BankingTask
from app.models.prediction import Prediction


def get_session_predictions(db: Session, session_id: str) -> list[dict]:
    results = (
        db.query(TaskRecord, BankingTask, Prediction)
        .join(BankingTask, TaskRecord.task_id == BankingTask.id)
        .join(Prediction, Prediction.task_record_id == TaskRecord.id)
        .filter(TaskRecord.session_id == session_id)
        .all()
    )

    predictions = []

    for task_record, banking_task, prediction in results:

        # Remove researcher_summary from the saved explanation
        # because it is not part of SavedPredictionResponse's
        # PredictionExplanation schema.
        explanation_data = prediction.explanation

        if isinstance(explanation_data, dict):
            explanation_data = {
                key: value
                for key, value in explanation_data.items()
                if key != "researcher_summary"
            }

        predictions.append({
            "task_type": banking_task.task_code,
            "predicted_confidence": prediction.predicted_confidence,
            "prediction_probability": prediction.prediction_probability,
            "class_probabilities": prediction.class_probabilities,
            "explanation": explanation_data,
            "recommendations": prediction.recommendations,
            "model_version": prediction.model_version,
        })

    return predictions