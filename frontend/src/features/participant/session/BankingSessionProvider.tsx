
import { useState, type ReactNode } from 'react'
import type { TaskResult } from '../../../types/models/session'
import type { PredictionResponse } from '../../../services/api/prediction'
import { BankingSessionContext } from './BankingSessionContext'
import { submitTaskRecord } from '../../../services/api/record'
import { submitPrediction } from '../../../services/api/prediction'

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
  const [predictionResults, setPredictionResults] = useState<PredictionResponse[]>([])

  const addPredictionResult = (prediction: PredictionResponse) => {
    setPredictionResults((previous) => {
      const existing = previous.filter(
        (item) => item.task_type !== prediction.task_type,
      )
      return [...existing, prediction]
    })
  }

  const addTaskResult = async (result: TaskResult): Promise<void> => {
    const taskType = result.taskId === 'bill' ? 'bill_payment' : result.taskId

    const record = {
      session_id: sessionId,
      task_type: taskType,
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

    if (mode === 'prediction') {
      const prediction = await submitPrediction({
        session_id: sessionId,
        task_type: taskType,
        behaviour: result.metrics,
      })

      addPredictionResult(prediction)
    } else {
      await submitTaskRecord(record)
    }

    setTaskResults((previousResults) => {
      const existingResults = previousResults.filter(
        (item) => item.taskId !== result.taskId,
      )

      return [...existingResults, result]
    })
  }

  const clearSession = () => {
    setTaskResults([])
    setPredictionResults([])
  }

  return (
    <BankingSessionContext.Provider
      value={{
        sessionId,
        participantId,
        mode,
        taskResults,
        predictionResults,
        addTaskResult,
        addPredictionResult,
        clearSession,
      }}
    >
      {children}
    </BankingSessionContext.Provider>
  )
}
