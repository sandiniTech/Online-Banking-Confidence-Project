
import { useNavigate } from 'react-router-dom'
import { useBankingSession } from '../session/useBankingSession'
import { useTaskProgress } from '../session/useTaskProgress'
import { bankingTasks } from '../session/bankingTasks'

function SessionCompletionPage() {
  const navigate = useNavigate()

  const { participantId, mode, taskResults, clearSession } =
    useBankingSession()

  const { completedCount, totalTasks, allTasksCompleted } =
    useTaskProgress()

  const handleFinish = () => {
    clearSession()
    navigate('/mode-selection', { replace: true })
  }

  if (!allTasksCompleted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center max-w-md">
          <h1 className="text-xl font-semibold text-slate-900">
            Session not completed
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Please complete all six banking tasks before viewing the
            completion summary.
          </p>
          <button
            onClick={() => navigate('/banking')}
            className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700"
          >
            Return to banking tasks
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
      <div className="max-w-4xl mx-auto">

        {/* Completion message */}
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
          <div className="mx-auto w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
            <span className="text-3xl text-emerald-600">✓</span>
          </div>

          <p className="text-sm font-semibold text-emerald-600 mt-5">
            SESSION COMPLETED
          </p>

          <h1 className="text-3xl font-bold text-slate-900 mt-2">
            Thank you for participating!
          </h1>

          <p className="text-slate-600 mt-3 max-w-xl mx-auto">
            You have successfully completed all six simulated online
            banking tasks. Your participation is greatly appreciated.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <div className="bg-slate-50 rounded-xl px-5 py-3">
              <p className="text-xs text-slate-500">Participant ID</p>
              <p className="font-semibold text-slate-900 mt-1">
                {participantId}
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl px-5 py-3">
              <p className="text-xs text-slate-500">Session mode</p>
              <p className="font-semibold text-slate-900 mt-1">
                {mode === 'training' ? 'Training Mode' : 'Prediction Mode'}
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl px-5 py-3">
              <p className="text-xs text-slate-500">Tasks completed</p>
              <p className="font-semibold text-slate-900 mt-1">
                {completedCount} / {totalTasks}
              </p>
            </div>
          </div>
        </div>

        {/* Task summary */}
        <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">
            Your task summary
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            A summary of your performance across the six banking tasks.
          </p>

          <div className="mt-6 space-y-3">
            {bankingTasks.map((task) => {
              const result = taskResults.find(
                (item) => item.taskId === task.id
              )

              if (!result) return null

              return (
                <div
                  key={task.id}
                  className="border border-slate-200 rounded-xl p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {task.number}. {task.name}
                      </h3>
                      <p className="text-xs text-emerald-600 mt-1">
                        Completed
                      </p>
                    </div>

                    <span className="text-emerald-600 text-xl">✓</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        Completion time
                      </p>
                      <p className="text-sm font-semibold text-slate-900 mt-1">
                        {result.metrics.taskCompletionTimeSec.toFixed(2)} sec
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">
                        Errors
                      </p>
                      <p className="text-sm font-semibold text-slate-900 mt-1">
                        {result.metrics.errorCount}
                      </p>
                    </div>

                    {mode === 'training' && (
                      <div>
                        <p className="text-xs text-slate-500">
                          Confidence rating
                        </p>
                        <p className="text-sm font-semibold text-slate-900 mt-1">
                          {result.selfConfidenceRating ?? 'Not provided'}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Mode-specific information */}
        <div className="mt-6 bg-blue-50 border border-blue-100 rounded-2xl p-6">
          {mode === 'training' ? (
            <>
              <h2 className="font-semibold text-blue-900">
                Thank you for your Training Mode participation
              </h2>
              <p className="text-sm text-blue-800 mt-2">
                Your task performance and self-reported confidence
                ratings will support the preparation of the research
                dataset for machine learning development.
              </p>
            </>
          ) : (
            <>
              <h2 className="font-semibold text-blue-900">
                Thank you for your Prediction Mode participation
              </h2>
              <p className="text-sm text-blue-800 mt-2">
                Your task behaviour has been recorded in this session.
                Actual confidence predictions and explanations will
                become available once the backend and trained machine
                learning model are integrated.
              </p>
            </>
          )}
        </div>

        {/* Finish button */}
        <div className="text-center mt-8">
          <button
            onClick={handleFinish}
            className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            Finish Session
          </button>
        </div>

        <p className="text-xs text-slate-500 text-center mt-5">
          This was a simulated banking research session. No real
          financial transactions were performed.
        </p>
      </div>
    </div>
  )
}

export default SessionCompletionPage
