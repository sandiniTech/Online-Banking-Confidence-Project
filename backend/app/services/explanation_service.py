
import numpy as np
import pandas as pd
import shap

from app.services.model_service import (
    model,
    FEATURE_COLUMNS,
    MODEL_CLASSES,
)


# Extract the preprocessing pipeline and trained classifier
preprocessing = model.named_steps["preprocessing"]
classifier = model.named_steps["classifier"]

# Create the SHAP explainer for the trained Random Forest
explainer = shap.TreeExplainer(classifier)


# Human-readable names for features
FEATURE_LABELS = {
    "task_encoding__task_code_balance": "Balance Inquiry Task",
    "task_encoding__task_code_beneficiary": "Add Beneficiary Task",
    "task_encoding__task_code_bill_payment": "Bill Payment Task",
    "task_encoding__task_code_login": "Login Task",
    "task_encoding__task_code_otp": "OTP Task",
    "task_encoding__task_code_transfer": "Fund Transfer Task",
    "numeric__task_completion_time_sec": "Task Completion Time",
    "numeric__error_count": "Error Count",
    "numeric__hesitation_time_sec": "Hesitation Time",
    "numeric__help_click_count": "Help Click Count",
    "numeric__form_correction_count": "Form Correction Count",
    "numeric__scroll_count": "Scroll Count",
    "numeric__mouse_movement_distance": "Mouse Movement Distance",
    "numeric__mouse_direction_changes": "Mouse Direction Changes",
    "numeric__mouse_jitter_score": "Mouse Jitter Score",
}


def explain_prediction(task_code: str, behaviour: dict) -> dict:
    """
    Generate an individual SHAP explanation for a confidence prediction.

    This function:
    1. Prepares the behavioral data.
    2. Applies the model preprocessing pipeline.
    3. Predicts confidence.
    4. Calculates SHAP contributions for the predicted class.
    5. Returns the most influential feature contributions.

    SHAP values explain the model output, not a participant's
    psychological state with certainty.
    """

    # Prepare the input data using the model's expected feature columns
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

    input_df = pd.DataFrame(
        [prediction_data],
        columns=FEATURE_COLUMNS,
    )

    # Transform features using the existing preprocessing pipeline
    transformed_data = preprocessing.transform(input_df)

    # Generate the prediction
    predicted_class = classifier.predict(transformed_data)[0]

    # Obtain probabilities for all confidence classes
    probabilities = classifier.predict_proba(transformed_data)[0]

    probability_mapping = {
        class_name: float(probability)
        for class_name, probability in zip(
            classifier.classes_,
            probabilities,
        )
    }

    # Find the index of the predicted class
    class_index = list(classifier.classes_).index(predicted_class)

    # Generate SHAP values
    shap_values = explainer.shap_values(transformed_data)

    # Extract contributions for the predicted class
    contributions = shap_values[0, :, class_index]

    # Retrieve transformed feature names and values
    feature_names = preprocessing.get_feature_names_out()
    transformed_values = transformed_data[0]

    # Build the individual feature explanation list
    feature_explanations = []

    for feature_name, feature_value, contribution in zip(
        feature_names,
        transformed_values,
        contributions,
    ):
        feature_explanations.append(
            {
                "feature": FEATURE_LABELS.get(
                    feature_name,
                    feature_name,
                ),
                "model_feature": feature_name,
                "feature_value": float(feature_value),
                "shap_value": float(contribution),
                "direction": (
                    "increases predicted class output"
                    if contribution > 0
                    else "decreases predicted class output"
                    if contribution < 0
                    else "no contribution"
                ),
            }
        )

    # Rank features by absolute contribution
    feature_explanations.sort(
        key=lambda item: abs(item["shap_value"]),
        reverse=True,
    )

    # Return the explanation result
    return {
        "predicted_confidence": str(predicted_class),
        "prediction_probability": probability_mapping[predicted_class],
        "class_probabilities": {
            "low": probability_mapping.get("low", 0.0),
            "medium": probability_mapping.get("medium", 0.0),
            "high": probability_mapping.get("high", 0.0),
        },
        "base_value": float(explainer.expected_value[class_index]),
        "feature_explanations": feature_explanations,
        "explanation_method": "SHAP TreeExplainer",
        "model_name": "Random Forest",
        "model_version": "1.0",
    }
