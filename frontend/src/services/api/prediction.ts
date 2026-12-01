
import { apiClient } from './client'
import type { TaskBehaviourMetrics } from './record'

export interface PredictionRequest {
  session_id: string
  task_type: string
  behaviour: TaskBehaviourMetrics
}

export interface FeatureExplanation {
  feature: string
  model_feature: string
  feature_value: number
  shap_value: number
  direction: string
}

export interface ContributionFactor {
  feature: string
  shap_value: number
  description: string
}

export interface ResearcherSummary {
  predicted_confidence: 'low' | 'medium' | 'high'
  prediction_probability: number
  summary: string
  strongest_positive_contributions: ContributionFactor[]
  strongest_negative_contributions: ContributionFactor[]
  explanation_method: string
}

export interface PredictionExplanation {
  predicted_confidence: 'low' | 'medium' | 'high'
  prediction_probability: number
  class_probabilities: Record<string, number>
  base_value: number
  feature_explanations: FeatureExplanation[]
  explanation_method: string
  model_name: string
  model_version: string
}

export interface Recommendation {
  category: string
  priority: 'low' | 'medium' | 'high'
  title: string
  reason: string
  recommendation: string
}

export interface PredictionResponse {
  task_type: string
  predicted_confidence: 'low' | 'medium' | 'high'
  prediction_probability: number
  class_probabilities: Record<string, number>
  explanation: PredictionExplanation
  researcher_summary: ResearcherSummary
  recommendations: Recommendation[]
}

export interface SavedPrediction {
  task_type: string
  predicted_confidence: 'low' | 'medium' | 'high'
  prediction_probability: number
  class_probabilities: Record<string, number>
  explanation: PredictionExplanation | null
  recommendations: Recommendation[] | null
  model_version: string | null
}

export async function submitPrediction(
  data: PredictionRequest,
): Promise<PredictionResponse> {
  return apiClient.post<PredictionResponse>('/prediction/', data)
}

export async function getSessionPredictions(
  sessionId: string,
): Promise<SavedPrediction[]> {
  return apiClient.get<SavedPrediction[]>(
    `/sessions/${sessionId}/predictions`,
  )
}
