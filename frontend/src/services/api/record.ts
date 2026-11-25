import { apiClient } from './client'

export interface TaskBehaviourMetrics {
  taskCompletionTimeSec: number
  errorCount: number
  hesitationTimeSec: number
  helpClickCount: number
  misclickCount: number
  formCorrectionCount: number
  scrollCount: number
  mouseMovementDistance: number
  mouseDirectionChanges: number
  mouseJitterScore: number
  taskCompleted: boolean
}

export interface TaskRecordCreate {
  session_id: string
  task_type: string
  behaviour: TaskBehaviourMetrics
  confidence_level?: 'low' | 'medium' | 'high'
}

export interface TaskRecordResponse {
  id: string
  session_id: string
  task_type: string
  mode: 'training' | 'prediction'
  behaviour: TaskBehaviourMetrics
  confidence_level?: 'low' | 'medium' | 'high' | null
}

export async function submitTaskRecord(
  data: TaskRecordCreate,
): Promise<TaskRecordResponse> {
  return apiClient.post<TaskRecordResponse>('/records/', data)
}