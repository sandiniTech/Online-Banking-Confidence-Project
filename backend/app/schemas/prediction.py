from typing import Dict, List
from uuid import UUID

from pydantic import Field

from app.schemas.common import BaseSchema, ConfidenceLevel
from app.schemas.task import TaskType
from app.schemas.behaviour import TaskBehaviourMetrics


class PredictionRequest(BaseSchema):
    session_id: UUID
    task_type: TaskType
    behaviour: TaskBehaviourMetrics


class FeatureExplanation(BaseSchema):
    feature: str
    model_feature: str
    feature_value: float
    shap_value: float
    direction: str


class ContributionFactor(BaseSchema):
    feature: str
    shap_value: float
    description: str


class ResearcherExplanationSummary(BaseSchema):
    predicted_confidence: ConfidenceLevel
    prediction_probability: float = Field(ge=0, le=1)
    summary: str
    strongest_positive_contributions: List[ContributionFactor]
    strongest_negative_contributions: List[ContributionFactor]
    explanation_method: str


class PredictionExplanation(BaseSchema):
    predicted_confidence: ConfidenceLevel
    prediction_probability: float = Field(ge=0, le=1)
    class_probabilities: Dict[str, float]
    base_value: float
    feature_explanations: List[FeatureExplanation]
    explanation_method: str
    model_name: str
    model_version: str


class RecommendationItem(BaseSchema):
    category: str
    priority: str
    title: str
    reason: str
    recommendation: str


class PredictionResponse(BaseSchema):
    task_type: TaskType
    predicted_confidence: ConfidenceLevel
    prediction_probability: float = Field(ge=0, le=1)
    class_probabilities: Dict[str, float]
    explanation: PredictionExplanation
    researcher_summary: ResearcherExplanationSummary
    recommendations: List[RecommendationItem]


class SavedPredictionResponse(BaseSchema):
    task_type: TaskType
    predicted_confidence: ConfidenceLevel
    prediction_probability: float = Field(ge=0, le=1)
    class_probabilities: Dict[str, float]
    explanation: PredictionExplanation | None = None
    recommendations: List[RecommendationItem] | None = None
    model_version: str | None = None