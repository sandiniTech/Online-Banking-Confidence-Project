import { createContext } from 'react'

import type {
  SessionMode,
  TaskResult,
} from '../../../types/models/session'

export interface BankingSessionContextType {
  sessionId: string
  participantId: string
  mode: SessionMode
  taskResults: TaskResult[]
  addTaskResult: (result: TaskResult) => void
  clearSession: () => void
}

export const BankingSessionContext =
  createContext<BankingSessionContextType | undefined>(undefined)