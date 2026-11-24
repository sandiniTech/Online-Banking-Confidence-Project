
import { useState, type ReactNode } from 'react'

import type { TaskResult } from '../../../types/models/session'

import {
  BankingSessionContext,
} from './BankingSessionContext'

interface BankingSessionProviderProps {
  participantId: string
  mode: 'training' | 'prediction'
  children: ReactNode
}

export function BankingSessionProvider({
  participantId,
  mode,
  children,
}: BankingSessionProviderProps) {
  const [taskResults, setTaskResults] = useState<TaskResult[]>([])

  const addTaskResult = (result: TaskResult) => {
    setTaskResults((previousResults) => {
      const existingResults = previousResults.filter(
        (item) => item.taskId !== result.taskId
      )

      return [...existingResults, result]
    })
  }

  const clearSession = () => {
    setTaskResults([])
  }

  return (
    <BankingSessionContext.Provider
      value={{
        participantId,
        mode,
        taskResults,
        addTaskResult,
        clearSession,
      }}
    >
      {children}
    </BankingSessionContext.Provider>
  )
}
