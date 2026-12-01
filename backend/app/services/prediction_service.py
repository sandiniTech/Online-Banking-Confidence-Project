import pandas as pd

from app.services.model_service import model, FEATURE_COLUMNS, MODEL_CLASSES


def predict_confidence(task_code: str, behaviour: dict) -> dict:
    """
    Predict participant confidence using behavioural data.
    """

    # Prepare the 10 features required by the trained model
    prediction_data = {
        "task_code": task_code,
        "task_completion_time_sec": behaviour["taskCompletionTimeSec"],
        "error_count": behaviour["errorCount"],
        "hesitation_time_sec": behaviour["hesitationTimeSec"],
        "help_click_count": behaviour["helpClickCount"],
        "form_correction_count": behaviour["formCorrectionCount"],
        "scroll_count": behaviour["scrollCount"],
        "mouse_movement_distance": behaviour["mouseMovementDistance"],
        "mouse_direction_changes": behaviour["mouseDirectionChanges"],
        "mouse_jitter_score": behaviour["mouseJitterScore"],
    }

    # Arrange features in the exact order expected by the model
    input_df = pd.DataFrame([prediction_data], columns=FEATURE_COLUMNS)

    # Generate prediction
    predicted_class = model.predict(input_df)[0]

    # Get prediction probabilities
    probabilities = model.predict_proba(input_df)[0]

    # Map probabilities to class names
    probability_mapping = {
        class_name: float(probability)
        for class_name, probability in zip(MODEL_CLASSES, probabilities)
    }

    # Arrange probabilities in a consistent order
    class_probabilities = {
        "low": probability_mapping.get("low", 0.0),
        "medium": probability_mapping.get("medium", 0.0),
        "high": probability_mapping.get("high", 0.0),
    }

    # Probability of the predicted class
    prediction_probability = probability_mapping[predicted_class]

    return {
        "predicted_confidence": predicted_class,
        "prediction_probability": float(prediction_probability),
        "class_probabilities": class_probabilities,
    }