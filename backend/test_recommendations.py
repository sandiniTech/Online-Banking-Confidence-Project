
from app.services.recommendation_service import generate_recommendations

behaviour = {
    "errorCount": 4,
    "hesitationTimeSec": 22,
    "helpClickCount": 3,
    "misclickCount": 5,
    "formCorrectionCount": 4,
    "taskCompletionTimeSec": 150,
}

recommendations = generate_recommendations(
    behaviour=behaviour,
    predicted_confidence="low",
)

print("\n--- RECOMMENDATION TEST ---\n")

for recommendation in recommendations:
    print(f'{recommendation["priority"].upper()} | {recommendation["title"]}')
    print(recommendation["recommendation"])
    print("-" * 60)
