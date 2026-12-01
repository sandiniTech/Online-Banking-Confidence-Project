
import { useNavigate } from 'react-router-dom'
import { useBankingSession } from '../session/useBankingSession'
import { useTaskProgress } from '../session/useTaskProgress'
import { bankingTasks } from '../session/bankingTasks'

function SessionCompletionPage() {
  const navigate = useNavigate()

  const {
    participantId,
    mode,
    taskResults,
    predictionResults,
    clearSession,
  } = useBankingSession()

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

  const formatConfidence = (value: string) =>
    value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()

  const getPredictionForTask = (taskId: string) => {
    const taskType = taskId === 'bill' ? 'bill_payment' : taskId

    return predictionResults.find(
      (prediction) =>
        prediction.task_type.toLowerCase() === taskType.toLowerCase(),
    )
  }

  const getPriorityStyle = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return 'bg-red-100 text-red-700'
      case 'medium':
        return 'bg-amber-100 text-amber-700'
      default:
        return 'bg-emerald-100 text-emerald-700'
    }
  }

  const getDirectionStyle = (direction: string) => {
    const normalized = direction.toLowerCase()

    if (
      normalized.includes('positive') ||
      normalized.includes('increase') ||
      normalized.includes('higher')
    ) {
      return 'text-emerald-700'
    }

    if (
      normalized.includes('negative') ||
      normalized.includes('decrease') ||
      normalized.includes('lower')
    ) {
      return 'text-red-700'
    }

    return 'text-slate-600'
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

          <div className="mt-6 space-y-4">
            {bankingTasks.map((task) => {
              const result = taskResults.find(
                (item) => item.taskId === task.id,
              )

              if (!result) return null

              const prediction =
                mode === 'prediction'
                  ? getPredictionForTask(task.id)
                  : undefined

              return (
                <div
                  key={task.id}
                  className="border border-slate-200 rounded-xl p-4 sm:p-5"
                >
                  {/* Task heading */}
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

                  {/* Task metrics */}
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

                    {mode === 'prediction' && (
                      <div>
                        <p className="text-xs text-slate-500">
                          AI-predicted confidence
                        </p>

                        {prediction ? (
                          <p className="text-sm font-semibold text-blue-700 mt-1">
                            {formatConfidence(
                              prediction.predicted_confidence,
                            )}
                          </p>
                        ) : (
                          <p className="text-sm text-amber-600 mt-1">
                            Prediction unavailable
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Prediction details */}
                  {mode === 'prediction' && prediction && (
                    <div className="mt-4 space-y-4">
                      {/* Probability section */}
                      <div className="bg-blue-50 rounded-xl p-4">
                        <p className="text-sm font-semibold text-blue-900">
                          Confidence prediction probabilities
                        </p>

                        <div className="mt-3 space-y-3">
                          {Object.entries(
                            prediction.class_probabilities,
                          ).map(([confidence, probability]) => (
                            <div key={confidence}>
                              <div className="flex justify-between text-xs text-slate-600 mb-1">
                                <span>{formatConfidence(confidence)}</span>
                                <span>
                                  {(probability * 100).toFixed(2)}%
                                </span>
                              </div>

                              <div className="h-2 bg-blue-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-blue-600 rounded-full"
                                  style={{
                                    width: `${probability * 100}%`,
                                  }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>

                        <p className="text-xs text-blue-800 mt-4">
                          Model version:{' '}
                          {prediction.explanation.model_version ?? 'N/A'}
                        </p>
                      </div>

                      {/* SHAP explanation */}
                      {prediction.explanation && (
                        <div className="bg-violet-50 border border-violet-100 rounded-xl p-4">
                          <h4 className="text-sm font-semibold text-violet-900">
                            Why did the model make this prediction?
                          </h4>

                          <p className="text-xs text-violet-700 mt-1">
                            The following behavioural features contributed
                            to the model's confidence prediction.
                          </p>

                          {prediction.explanation.explanation_method && (
                            <p className="text-xs text-violet-700 mt-2">
                              Explanation method:{' '}
                              {prediction.explanation.explanation_method}
                            </p>
                          )}

                          {prediction.explanation.feature_explanations?.length > 0 ? (
                            <div className="mt-4 space-y-3">
                              {prediction.explanation.feature_explanations.map(
                                (feature, index) => (
                                  <div
                                    key={`${feature.feature}-${index}`}
                                    className="bg-white rounded-lg p-3 border border-violet-100"
                                  >
                                    <div className="flex flex-wrap justify-between items-start gap-2">
                                      <p className="text-sm font-medium text-slate-900">
                                        {feature.feature}
                                      </p>

                                      <span
                                        className={`text-xs font-semibold ${getDirectionStyle(
                                          feature.direction,
                                        )}`}
                                      >
                                        {feature.direction}
                                      </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3 mt-2">
                                      <div>
                                        <p className="text-xs text-slate-500">
                                          Behaviour value
                                        </p>
                                        <p className="text-sm font-medium text-slate-800 mt-1">
                                          {Number(
                                            feature.feature_value,
                                          ).toFixed(3)}
                                        </p>
                                      </div>

                                      <div>
                                        <p className="text-xs text-slate-500">
                                          SHAP value
                                        </p>
                                        <p
                                          className={`text-sm font-semibold mt-1 ${
                                            feature.shap_value >= 0
                                              ? 'text-emerald-700'
                                              : 'text-red-700'
                                          }`}
                                        >
                                          {feature.shap_value >= 0
                                            ? '+'
                                            : ''}
                                          {Number(
                                            feature.shap_value,
                                          ).toFixed(4)}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                ),
                              )}
                            </div>
                          ) : (
                            <p className="text-sm text-violet-700 mt-3">
                              No individual feature explanations are
                              available for this prediction.
                            </p>
                          )}
                        </div>
                      )}

                      {/* Recommendations */}
                      {prediction.recommendations &&
                        prediction.recommendations.length > 0 && (
                          <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
                            <h4 className="text-sm font-semibold text-amber-900">
                              Recommended improvements
                            </h4>

                            <p className="text-xs text-amber-800 mt-1">
                              Suggestions based on the observed
                              behavioural patterns.
                            </p>

                            <div className="mt-4 space-y-3">
                              {prediction.recommendations.map(
                                (recommendation, index) => (
                                  <div
                                    key={`${recommendation.category}-${index}`}
                                    className="bg-white border border-amber-100 rounded-lg p-3"
                                  >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                      <h5 className="text-sm font-semibold text-slate-900">
                                        {recommendation.title}
                                      </h5>

                                      <span
                                        className={`text-xs font-semibold px-2 py-1 rounded-full ${getPriorityStyle(
                                          recommendation.priority,
                                        )}`}
                                      >
                                        {recommendation.priority.toUpperCase()} PRIORITY
                                      </span>
                                    </div>

                                    <p className="text-xs text-slate-500 mt-2">
                                      Category: {recommendation.category}
                                    </p>

                                    <p className="text-sm text-slate-700 mt-2">
                                      <span className="font-medium">
                                        Reason:
                                      </span>{' '}
                                      {recommendation.reason}
                                    </p>

                                    <p className="text-sm text-amber-800 mt-2">
                                      <span className="font-medium">
                                        Recommendation:
                                      </span>{' '}
                                      {recommendation.recommendation}
                                    </p>
                                  </div>
                                ),
                              )}
                            </div>
                          </div>
                        )}

                      {/* Fallback */}
                      {!prediction.explanation &&
                        (!prediction.recommendations ||
                          prediction.recommendations.length === 0) && (
                          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                            <p className="text-sm text-slate-600">
                              Additional explanations and recommendations
                              are not available for this task.
                            </p>
                          </div>
                        )}
                    </div>
                  )}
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
                Your confidence predictions
              </h2>

              <p className="text-sm text-blue-800 mt-2">
                The predictions below are generated by the trained
                machine learning model based on your task behaviour.
                They represent estimated confidence levels, not
                measurements of your actual feelings.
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
