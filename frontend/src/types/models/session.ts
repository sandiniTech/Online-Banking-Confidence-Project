
export type SessionMode = 'training' | 'prediction'

export type BankingTaskId =
  | 'login'
  | 'balance'
  | 'beneficiary'
  | 'transfer'
  | 'otp'
  | 'bill'

export type TaskStatus =
  | 'not_started'
  | 'in_progress'
  | 'completed'

export type ConfidenceLevel =
  | 'Low'
  | 'Medium'
  | 'High'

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

export interface TaskResult {
  taskId: BankingTaskId
  participantId: string
  mode: SessionMode
  metrics: TaskBehaviourMetrics
  selfConfidenceRating?: ConfidenceLevel
}

export interface BankingSession {
  participantId: string
  mode: SessionMode
  currentTaskIndex: number
  taskResults: TaskResult[]
  startedAt: string
  completedAt?: string
}
