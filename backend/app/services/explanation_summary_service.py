def generate_researcher_summary(explanation: dict) -> dict:
    """
    Generate a researcher-friendly textual summary of an individual
    SHAP explanation.

    Positive SHAP values contribute toward the predicted class output.
    Negative SHAP values contribute away from the predicted class output.

    This describes model behavior, not a participant's psychological
    state with certainty.
    """

    predicted_class = explanation["predicted_confidence"].capitalize()
    probability = explanation["prediction_probability"]

    feature_explanations = explanation["feature_explanations"]

    # Separate features according to their contribution
    positive_features = [
        feature
        for feature in feature_explanations
        if feature["shap_value"] > 0
    ]

    negative_features = [
        feature
        for feature in feature_explanations
        if feature["shap_value"] < 0
    ]

    # Sort by contribution strength
    positive_features.sort(
        key=lambda feature: abs(feature["shap_value"]),
        reverse=True
    )

    negative_features.sort(
        key=lambda feature: abs(feature["shap_value"]),
        reverse=True
    )

    # Select the three strongest contributions in each direction
    strongest_positive = positive_features[:3]
    strongest_negative = negative_features[:3]

    # Convert feature contributions into readable descriptions
    supporting_factors = [
        {
            "feature": feature["feature"],
            "shap_value": feature["shap_value"],
            "description": (
                f"{feature['feature']} contributed toward "
                f"the predicted {predicted_class} output."
            )
        }
        for feature in strongest_positive
    ]

    opposing_factors = [
        {
            "feature": feature["feature"],
            "shap_value": feature["shap_value"],
            "description": (
                f"{feature['feature']} contributed away from "
                f"the predicted {predicted_class} output."
            )
        }
        for feature in strongest_negative
    ]

    # Create a simple overall summary
    summary = (
        f"The model predicted {predicted_class} confidence "
        f"with a probability of {probability:.1%}. "
    )

    if supporting_factors:
        supporting_names = [
            factor["feature"]
            for factor in supporting_factors
        ]

        summary += (
            "The strongest positive contributions came from "
            + ", ".join(supporting_names)
            + ". "
        )

    if opposing_factors:
        opposing_names = [
            factor["feature"]
            for factor in opposing_factors
        ]

        summary += (
            "The strongest negative contributions came from "
            + ", ".join(opposing_names)
            + ". "
        )

    summary += (
        "These explanations describe how the machine learning "
        "model arrived at its prediction and should not be "
        "interpreted as definitive evidence of the participant's "
        "actual psychological confidence."
    )

    return {
        "predicted_confidence": predicted_class,
        "prediction_probability": probability,
        "summary": summary,
        "strongest_positive_contributions": supporting_factors,
        "strongest_negative_contributions": opposing_factors,
        "explanation_method": explanation.get(
            "explanation_method",
            "SHAP"
        ),
    }