import { useState, type ReactNode } from 'react'
import type { TaskResult } from '../../../types/models/session'
import { BankingSessionContext } from './BankingSessionContext'
import { submitTaskRecord } from '../../../services/api/record'

interface BankingSessionProviderProps {
  sessionId: string
  participantId: string
  mode: 'training' | 'prediction'
  children: ReactNode
}

export function BankingSessionProvider({
  sessionId,
  participantId,
  mode,
  children,
}: BankingSessionProviderProps) {
  const [taskResults, setTaskResults] = useState<TaskResult[]>([])

  const addTaskResult = (result: TaskResult) => {
    setTaskResults((previousResults) => {
      const existingResults = previousResults.filter(
        (item) => item.taskId !== result.taskId,
      )

      return [...existingResults, result]
    })

    const record = {
      session_id: sessionId,
      task_type: result.taskId,
      behaviour: result.metrics,
      ...(mode === 'training' && result.selfConfidenceRating
        ? {
            confidence_level:
              result.selfConfidenceRating.toLowerCase() as
                | 'low'
                | 'medium'
                | 'high',
          }
        : {}),
    }

    submitTaskRecord(record).catch((error) => {
      console.error('Failed to submit task record:', error)
    })
  }

  const clearSession = () => {
    setTaskResults([])
  }

  return (
    <BankingSessionContext.Provider
      value={{
        sessionId,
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