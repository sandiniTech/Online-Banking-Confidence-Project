
from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models.session import Session as DBSession
from app.models.banking_task import BankingTask
from app.models.task_record import TaskRecord
from app.models.prediction import Prediction

from app.schemas.common import Mode
from app.schemas.prediction import PredictionRequest

from app.services.prediction_service import predict_confidence
from app.services.model_service import model_bundle

from app.services.explanation_service import explain_prediction
from app.services.explanation_summary_service import generate_researcher_summary
from app.services.recommendation_service import generate_recommendations


def create_prediction_record(
    db: Session,
    request_data: PredictionRequest,
) -> dict:

    # 1. Validate the session
    session = (
        db.query(DBSession)
        .filter(DBSession.id == str(request_data.session_id))
        .first()
    )

    if session is None:
        raise HTTPException(status_code=404, detail="Session not found")

    # 2. Ensure this is a Prediction Mode session
    if session.mode != Mode.PREDICTION.value:
        raise HTTPException(
            status_code=422,
            detail="Predictions can only be generated in prediction mode",
        )

    # 3. Find the banking task
    banking_task = (
        db.query(BankingTask)
        .filter(BankingTask.task_code == request_data.task_type.value)
        .first()
    )

    if banking_task is None:
        raise HTTPException(status_code=404, detail="Banking task not found")

    # 4. Prevent duplicate records for the same task in one session
    existing_record = (
        db.query(TaskRecord)
        .filter(
            TaskRecord.session_id == session.id,
            TaskRecord.task_id == banking_task.id,
        )
        .first()
    )

    if existing_record is not None:
        raise HTTPException(
            status_code=409,
            detail="This task has already been recorded in this session",
        )

    behaviour = request_data.behaviour
    behaviour_data = behaviour.model_dump(by_alias=True)

    # 5. Create the task record (without a self-confidence rating)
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
        confidence_label=None,
    )

    try:
        # 6. Add the task record to the transaction
        db.add(new_record)
        db.flush()

        # 7. Generate the ML prediction
        prediction_result = predict_confidence(
            task_code=request_data.task_type.value,
            behaviour=behaviour_data,
        )

        # 8. Generate the individual SHAP explanation
        explanation_result = explain_prediction(
            task_code=request_data.task_type.value,
            behaviour=behaviour_data,
        )

        # 9. Generate the researcher-friendly summary
        summary_result = generate_researcher_summary(
            explanation_result
        )

        # 10. Generate behavioural recommendations
        recommendations = generate_recommendations(
            behaviour=behaviour_data,
            predicted_confidence=prediction_result["predicted_confidence"],
        )

        # 11. Create the prediction record linked to the task record
        # Save the SHAP explanation, researcher summary, and recommendations
        new_prediction = Prediction(
            task_record_id=new_record.id,
            predicted_confidence=prediction_result["predicted_confidence"],
            prediction_probability=prediction_result["prediction_probability"],
            class_probabilities=prediction_result["class_probabilities"],
            explanation={
                "predicted_confidence": explanation_result["predicted_confidence"].lower(),
                "prediction_probability": explanation_result["prediction_probability"],
                "class_probabilities": explanation_result["class_probabilities"],
                "base_value": explanation_result["base_value"],
                "feature_explanations": explanation_result["feature_explanations"],
                "explanation_method": explanation_result["explanation_method"],
                "model_name": explanation_result["model_name"],
                "model_version": explanation_result["model_version"],
                "researcher_summary": {
                    "predicted_confidence": summary_result["predicted_confidence"].lower(),
                    "prediction_probability": summary_result["prediction_probability"],
                    "summary": summary_result["summary"],
                    "strongest_positive_contributions": (
                        summary_result["strongest_positive_contributions"]
                    ),
                    "strongest_negative_contributions": (
                        summary_result["strongest_negative_contributions"]
                    ),
                    "explanation_method": summary_result["explanation_method"],
                },
            },
            recommendations=recommendations,
            model_version=model_bundle["version"],
        )

        db.add(new_prediction)

        # 12. Save both records together
        db.commit()

        db.refresh(new_record)
        db.refresh(new_prediction)

    except Exception:
        db.rollback()
        raise

    # 13. Return prediction, XAI information, and recommendations
    return {
        "task_type": banking_task.task_code,

        # Original prediction response
        "predicted_confidence": prediction_result["predicted_confidence"],
        "prediction_probability": prediction_result["prediction_probability"],
        "class_probabilities": prediction_result["class_probabilities"],

        # Individual SHAP explanation
        "explanation": {
            "predicted_confidence": explanation_result["predicted_confidence"].lower(),
            "prediction_probability": explanation_result["prediction_probability"],
            "class_probabilities": explanation_result["class_probabilities"],
            "base_value": explanation_result["base_value"],
            "feature_explanations": explanation_result["feature_explanations"],
            "explanation_method": explanation_result["explanation_method"],
            "model_name": explanation_result["model_name"],
            "model_version": explanation_result["model_version"],
        },

        # Researcher-friendly summary
        "researcher_summary": {
            "predicted_confidence": summary_result["predicted_confidence"].lower(),
            "prediction_probability": summary_result["prediction_probability"],
            "summary": summary_result["summary"],
            "strongest_positive_contributions": (
                summary_result["strongest_positive_contributions"]
            ),
            "strongest_negative_contributions": (
                summary_result["strongest_negative_contributions"]
            ),
            "explanation_method": summary_result["explanation_method"],
        },

        # Behavioural recommendations
        "recommendations": recommendations,
    }
