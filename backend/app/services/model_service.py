from pathlib import Path

import joblib


# Path to the saved ML model bundle
MODEL_PATH = Path(__file__).resolve().parent.parent / "ml" / "online_banking_confidence_model.joblib"


# Load the saved model bundle
model_bundle = joblib.load(MODEL_PATH)

# Extract the trained model
model = model_bundle["model"]

# Extract the feature columns expected by the model
FEATURE_COLUMNS = model_bundle["feature_columns"]

# Extract the confidence classes
MODEL_CLASSES = model_bundle["classes"]


def get_model_info() -> dict:
    """
    Return information about the loaded model.
    """
    return {
        "model_name": model_bundle["model_name"],
        "version": model_bundle["version"],
        "feature_columns": FEATURE_COLUMNS,
        "classes": MODEL_CLASSES,
    }