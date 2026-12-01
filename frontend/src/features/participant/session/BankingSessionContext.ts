import { createContext } from 'react'

import type {
  SessionMode,
  TaskResult,
} from '../../../types/models/session'

import type { PredictionResponse } from '../../../services/api/prediction'

export interface BankingSessionContextType {
  sessionId: string
  participantId: string
  mode: SessionMode
  taskResults: TaskResult[]
  predictionResults: PredictionResponse[]
  addTaskResult: (result: TaskResult) => Promise<void>
  addPredictionResult: (prediction: PredictionResponse) => void
  clearSession: () => void
}

export const BankingSessionContext =
  createContext<BankingSessionContextType | undefined>(undefined)