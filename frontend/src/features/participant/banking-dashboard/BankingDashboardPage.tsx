
import { useNavigate } from 'react-router-dom'

import { useBankingSession } from '../session/useBankingSession'
import { useTaskProgress } from '../session/useTaskProgress'
import { bankingTasks } from '../session/bankingTasks'

function BankingDashboardPage() {
  const navigate = useNavigate()

  const { sessionId, participantId, mode } = useBankingSession()

  const {
    completedCount,
    totalTasks,
    nextTask,
    isTaskCompleted,
    progressPercentage,
    allTasksCompleted,
  } = useTaskProgress()

  const handleStartTask = (route: string) => {
    navigate(route, {
      state: {
        sessionId,
        mode,
        participantId,
      },
    })
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Online Banking
            </h1>
            <p className="text-sm text-slate-500">
              Confidence System
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600">
              Participant: <strong>{participantId}</strong>
            </span>

            <span className="px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
              {mode === 'training' ? 'Training Mode' : 'Prediction Mode'}
            </span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-6 py-10">

        {/* Welcome */}
        <div className="mb-9">
          <p className="text-sm font-semibold text-blue-600 mb-2">
            PARTICIPANT DASHBOARD
          </p>

          <h2 className="text-3xl font-bold text-slate-900">
            Welcome to Your Banking Session
          </h2>

          <p className="text-slate-500 mt-3 max-w-2xl leading-relaxed">
            Complete the six simulated banking activities listed below.
            Follow the instructions provided for each task.
          </p>
        </div>

        {/* Session Information */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-8">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-slate-900">
                Your Research Session
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Track your progress through the six banking activities.
              </p>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-2xl font-bold text-blue-600">
                {completedCount}/{totalTasks}
              </p>

              <p className="text-xs text-slate-500">
                Tasks Completed
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-700">
                Session Progress
              </span>

              <span className="text-sm font-semibold text-blue-600">
                {progressPercentage}%
              </span>
            </div>

            <div
              className="w-full h-3 bg-slate-100 rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={progressPercentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Banking session progress"
            >
              <div
                className="h-full bg-blue-600 rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Task List */}
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl font-bold text-slate-900">
            Banking Activities
          </h3>

          <span className="text-sm text-slate-500">
            Complete in order
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {bankingTasks.map((task) => {
            const completed = isTaskCompleted(task.id)
            const isNextTask = nextTask?.id === task.id

            return (
              <div
                key={task.id}
                className={`bg-white border rounded-2xl p-6 flex gap-4 transition ${
                  completed
                    ? 'border-emerald-200'
                    : isNextTask
                      ? 'border-blue-200 shadow-sm'
                      : 'border-slate-200'
                }`}
              >
                {/* Task Number */}
                <div
                  className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center font-bold ${
                    completed
                      ? 'bg-emerald-50 text-emerald-700'
                      : isNextTask
                        ? 'bg-blue-50 text-blue-700'
                        : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {completed ? '✓' : task.number}
                </div>

                {/* Task Details */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-slate-900">
                    {task.name}
                  </h4>

                  <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                    {task.description}
                  </p>

                  {/* Task Status */}
                  <div className="mt-4">
                    {completed ? (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium">
                        Completed
                      </span>
                    ) : isNextTask ? (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
                        Ready to start
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-medium">
                        Locked
                      </span>
                    )}
                  </div>

                  {/* Task Action */}
                  {isNextTask && (
                    <button
                      type="button"
                      onClick={() => handleStartTask(task.route)}
                      className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-800 transition"
                    >
                      Start Task →
                    </button>
                  )}
                </div>
              </div>
            )
          })}

        </div>

        {/* Instructions */}
        <div className="mt-8 bg-blue-50 border border-blue-100 rounded-xl p-5">
          <h4 className="font-semibold text-blue-900">
            Before you begin
          </h4>

          <p className="text-sm text-blue-800 mt-2 leading-relaxed">
            Use only the fictional information provided by this simulation.
            Do not enter real banking credentials or personal financial details.
          </p>
        </div>

        {/* Continue Session */}
        <div className="mt-8 flex justify-end">
          {!allTasksCompleted && nextTask ? (
            <button
              type="button"
              onClick={() => handleStartTask(nextTask.route)}
              className="px-8 py-3.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-sm"
            >
              {completedCount === 0
                ? 'Start Banking Session →'
                : 'Continue Banking Session →'}
            </button>
          ) : (
            <div className="px-6 py-3 rounded-xl bg-emerald-50 text-emerald-700 font-semibold">
              All Tasks Completed ✓
            </div>
          )}
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-5 text-center text-sm text-slate-500">
        Online Banking Confidence System · Research Prototype
      </footer>

    </div>
  )
}

export default BankingDashboardPage
