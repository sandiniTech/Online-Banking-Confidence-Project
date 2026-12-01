
from typing import Any


def generate_recommendations(
    behaviour: dict[str, Any],
    predicted_confidence: str,
) -> list[dict[str, str]]:
    """
    Generate rule-based recommendations using behavioural metrics
    and predicted confidence.

    Thresholds are initial heuristic values and should be
    reviewed/adjusted after analysing collected data.
    """

    recommendations: list[dict[str, str]] = []

    # --------------------------------------------------
    # 1. Error count
    # --------------------------------------------------
    error_count = behaviour.get("errorCount", 0)

    if error_count >= 3:
        recommendations.append({
            "category": "Error Prevention",
            "priority": "high",
            "title": "Improve error prevention",
            "reason": (
                f"The participant encountered {error_count} errors "
                "during the task."
            ),
            "recommendation": (
                "Review input validation, clarify error messages, "
                "and prevent common mistakes before submission."
            ),
        })

    # --------------------------------------------------
    # 2. Hesitation time
    # --------------------------------------------------
    hesitation_time = behaviour.get("hesitationTimeSec", 0)

    if hesitation_time >= 15:
        recommendations.append({
            "category": "Navigation Guidance",
            "priority": "medium",
            "title": "Improve task guidance",
            "reason": (
                f"The participant recorded {hesitation_time} seconds "
                "of hesitation."
            ),
            "recommendation": (
                "Provide clearer instructions, improve labels, and "
                "make the next action easier to identify."
            ),
        })

    # --------------------------------------------------
    # 3. Help clicks
    # --------------------------------------------------
    help_click_count = behaviour.get("helpClickCount", 0)

    if help_click_count >= 2:
        recommendations.append({
            "category": "User Assistance",
            "priority": "medium",
            "title": "Enhance contextual assistance",
            "reason": (
                f"The participant requested assistance "
                f"{help_click_count} times."
            ),
            "recommendation": (
                "Improve the visibility and usefulness of help content "
                "and provide contextual guidance where needed."
            ),
        })

    # --------------------------------------------------
    # 4. Misclicks
    # --------------------------------------------------
    misclick_count = behaviour.get("misclickCount", 0)

    if misclick_count >= 3:
        recommendations.append({
            "category": "Interaction Design",
            "priority": "medium",
            "title": "Improve clickable elements",
            "reason": (
                f"The participant recorded {misclick_count} misclicks."
            ),
            "recommendation": (
                "Review button placement, clickable area sizes, "
                "spacing, and visual distinction between interactive elements."
            ),
        })

    # --------------------------------------------------
    # 5. Form corrections
    # --------------------------------------------------
    correction_count = behaviour.get("formCorrectionCount", 0)

    if correction_count >= 3:
        recommendations.append({
            "category": "Form Usability",
            "priority": "medium",
            "title": "Simplify form interactions",
            "reason": (
                f"The participant made {correction_count} form corrections."
            ),
            "recommendation": (
                "Review field labels, input formats, default values, "
                "and form layout to reduce unnecessary corrections."
            ),
        })

    # --------------------------------------------------
    # 6. Task completion time
    # --------------------------------------------------
    completion_time = behaviour.get("taskCompletionTimeSec", 0)

    if completion_time >= 120:
        recommendations.append({
            "category": "Task Efficiency",
            "priority": "medium",
            "title": "Review task efficiency",
            "reason": (
                f"The task took {completion_time} seconds to complete."
            ),
            "recommendation": (
                "Review the workflow for unnecessary steps, "
                "confusing navigation, or opportunities to simplify the task."
            ),
        })

    # --------------------------------------------------
    # 7. Predicted confidence
    # --------------------------------------------------
    confidence = predicted_confidence.lower()

    if confidence == "low":
        recommendations.append({
            "category": "Confidence Support",
            "priority": "high",
            "title": "Review the overall user experience",
            "reason": (
                "The machine learning model predicted low confidence "
                "for this task."
            ),
            "recommendation": (
                "Review the behavioural patterns and SHAP explanations "
                "alongside the task interface to identify potential "
                "usability improvements."
            ),
        })

    elif confidence == "medium":
        recommendations.append({
            "category": "Usability Improvement",
            "priority": "low",
            "title": "Identify opportunities for improvement",
            "reason": (
                "The machine learning model predicted medium confidence "
                "for this task."
            ),
            "recommendation": (
                "Review the task flow and behavioural metrics to identify "
                "areas where clearer guidance or simpler interactions "
                "may improve the user experience."
            ),
        })

    # --------------------------------------------------
    # 8. No issues detected
    # --------------------------------------------------
    if not recommendations:
        recommendations.append({
            "category": "Positive Performance",
            "priority": "low",
            "title": "Maintain the current task design",
            "reason": (
                "No behavioural thresholds for recommendations "
                "were triggered during this task."
            ),
            "recommendation": (
                "Continue monitoring participant behaviour to ensure "
                "the task remains clear, accessible, and easy to complete."
            ),
        })

    return recommendations
