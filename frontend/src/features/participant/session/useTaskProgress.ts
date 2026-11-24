import type { BankingTaskId } from '../../../types/models/session'
import { useBankingSession } from './useBankingSession'
import { bankingTasks } from './bankingTasks'

export function useTaskProgress() {
  const { taskResults } = useBankingSession()

  const completedTaskIds = taskResults.map((result) => result.taskId)

  const completedCount = bankingTasks.filter((task) =>
    completedTaskIds.includes(task.id)
  ).length

  const nextTask = bankingTasks.find(
    (task) => !completedTaskIds.includes(task.id)
  )

  const isTaskCompleted = (taskId: BankingTaskId) =>
    completedTaskIds.includes(taskId)

  const progressPercentage = Math.round(
    (completedCount / bankingTasks.length) * 100
  )

  const allTasksCompleted = completedCount === bankingTasks.length

  return {
    completedCount,
    totalTasks: bankingTasks.length,
    nextTask,
    isTaskCompleted,
    progressPercentage,
    allTasksCompleted,
  }
}