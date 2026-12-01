import { useEffect, useState } from 'react'
import { getParticipants, type Participant } from '../../services/api/participant'
import {
  getParticipantSessions,
  type ParticipantSession,
} from '../../services/api/participantSessions'
import {
  getSessionPredictions,
  type SavedPrediction,
} from '../../services/api/prediction'

function formatConfidence(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

function formatProbability(value: number) {
  const percentage = value <= 1 ? value * 100 : value
  return `${percentage.toFixed(1)}%`
}

function formatDate(value: string) {
  return new Date(value).toLocaleString()
}

function getConfidenceStyle(confidence: string) {
  switch (confidence.toLowerCase()) {
    case 'low':
      return 'bg-red-50 text-red-700 border-red-200'
    case 'medium':
      return 'bg-amber-50 text-amber-700 border-amber-200'
    case 'high':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200'
    default:
      return 'bg-slate-50 text-slate-700 border-slate-200'
  }
}

function PredictionPage() {
  const [participants, setParticipants] = useState<Participant[]>([])
  const [sessions, setSessions] = useState<ParticipantSession[]>([])
  const [predictions, setPredictions] = useState<SavedPrediction[]>([])

  const [selectedParticipantId, setSelectedParticipantId] = useState('')
  const [selectedSessionId, setSelectedSessionId] = useState('')

  const [participantsLoading, setParticipantsLoading] = useState(true)
  const [sessionsLoading, setSessionsLoading] = useState(false)
  const [predictionsLoading, setPredictionsLoading] = useState(false)

  const [participantsError, setParticipantsError] = useState('')
  const [sessionsError, setSessionsError] = useState('')
  const [predictionsError, setPredictionsError] = useState('')

  // Load participants when the page opens
  useEffect(() => {
    let active = true

    async function loadParticipants() {
      try {
        setParticipantsLoading(true)
        setParticipantsError('')

        const data = await getParticipants()

        if (active) {
          setParticipants(data)
        }
      } catch (error) {
        if (active) {
          setParticipantsError(
            error instanceof Error
              ? error.message
              : 'Failed to load participants.',
          )
        }
      } finally {
        if (active) {
          setParticipantsLoading(false)
        }
      }
    }

    loadParticipants()

    return () => {
      active = false
    }
  }, [])

  // Load sessions whenever the selected participant changes
  useEffect(() => {
    let active = true

    async function loadSessions() {
      if (!selectedParticipantId) {
        setSessions([])
        setSelectedSessionId('')
        return
      }

      try {
        setSessionsLoading(true)
        setSessionsError('')
        setSessions([])
        setSelectedSessionId('')

        const data = await getParticipantSessions(selectedParticipantId)

        if (active) {
          setSessions(data)
        }
      } catch (error) {
        if (active) {
          setSessionsError(
            error instanceof Error
              ? error.message
              : 'Failed to load participant sessions.',
          )
        }
      } finally {
        if (active) {
          setSessionsLoading(false)
        }
      }
    }

    loadSessions()

    return () => {
      active = false
    }
  }, [selectedParticipantId])

  // Load predictions whenever the selected session changes
  useEffect(() => {
    let active = true

    async function loadPredictions() {
      if (!selectedSessionId) {
        setPredictions([])
        setPredictionsError('')
        return
      }

      try {
        setPredictionsLoading(true)
        setPredictionsError('')
        setPredictions([])

        const data = await getSessionPredictions(selectedSessionId)

        if (active) {
          setPredictions(data)
        }
      } catch (error) {
        if (active) {
          setPredictionsError(
            error instanceof Error
              ? error.message
              : 'Failed to load predictions.',
          )
        }
      } finally {
        if (active) {
          setPredictionsLoading(false)
        }
      }
    }

    loadPredictions()

    return () => {
      active = false
    }
  }, [selectedSessionId])

  // Only Prediction Mode sessions are available for researcher prediction review
  const predictionSessions = sessions.filter(
    (session) => session.mode === 'prediction',
  )

  const selectedSession = sessions.find(
    (session) => session.id === selectedSessionId,
  )

  const averageProbability =
    predictions.length > 0
      ? predictions.reduce(
          (total, prediction) => total + prediction.prediction_probability,
          0,
        ) / predictions.length
      : 0

  const confidenceCounts = {
    low: predictions.filter(
      (prediction) => prediction.predicted_confidence.toLowerCase() === 'low',
    ).length,
    medium: predictions.filter(
      (prediction) => prediction.predicted_confidence.toLowerCase() === 'medium',
    ).length,
    high: predictions.filter(
      (prediction) => prediction.predicted_confidence.toLowerCase() === 'high',
    ).length,
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Page heading */}
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
            <span>Researcher Dashboard</span>
            <span>/</span>
            <span>Prediction</span>
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Confidence Prediction
          </h1>

          <p className="text-slate-600 mt-2">
            Review predicted participant confidence levels and behavioural
            explanations.
          </p>
        </div>

        {/* Model status */}
        <div
          className={`border rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            selectedSessionId && predictions.length > 0
              ? 'bg-emerald-50 border-emerald-200'
              : 'bg-blue-50 border-blue-200'
          }`}
        >
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  selectedSessionId && predictions.length > 0
                    ? 'bg-emerald-500'
                    : 'bg-blue-500'
                }`}
              />

              <h2
                className={`font-semibold ${
                  selectedSessionId && predictions.length > 0
                    ? 'text-emerald-900'
                    : 'text-blue-900'
                }`}
              >
                {selectedSessionId && predictions.length > 0
                  ? 'Saved Predictions Connected'
                  : 'Prediction Records Available'}
              </h2>
            </div>

            <p
              className={`text-sm mt-2 ${
                selectedSessionId && predictions.length > 0
                  ? 'text-emerald-800'
                  : 'text-blue-800'
              }`}
            >
              Select a participant and Prediction Mode session to review
              saved machine learning results.
            </p>
          </div>

          <span
            className={`text-xs font-semibold px-3 py-2 rounded-lg whitespace-nowrap border ${
              selectedSessionId && predictions.length > 0
                ? 'bg-white text-emerald-800 border-emerald-200'
                : 'bg-white text-blue-800 border-blue-200'
            }`}
          >
            {selectedSessionId && predictions.length > 0
              ? 'Connected'
              : 'Backend Integrated'}
          </span>
        </div>

        {/* Selection area */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Select Research Session
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Choose a participant and a Prediction Mode session to review
              its saved prediction results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">

            {/* Participant selection */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Participant
              </label>

              <select
                value={selectedParticipantId}
                onChange={(event) => {
                  setSelectedParticipantId(event.target.value)
                  setSelectedSessionId('')
                  setPredictions([])
                }}
                disabled={participantsLoading || !!participantsError}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm bg-white text-slate-700 disabled:bg-slate-100"
              >
                <option value="">
                  {participantsLoading
                    ? 'Loading participants...'
                    : participants.length === 0
                      ? 'No participants available'
                      : 'Select a participant'}
                </option>

                {participants.map((participant) => (
                  <option key={participant.id} value={participant.id}>
                    {participant.participant_code}
                  </option>
                ))}
              </select>

              {participantsError && (
                <p className="text-sm text-red-600 mt-2">
                  {participantsError}
                </p>
              )}
            </div>

            {/* Session selection */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Prediction Session
              </label>

              <select
                value={selectedSessionId}
                onChange={(event) => {
                  setSelectedSessionId(event.target.value)
                  setPredictions([])
                }}
                disabled={!selectedParticipantId || sessionsLoading}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm bg-white text-slate-700 disabled:bg-slate-100"
              >
                <option value="">
                  {!selectedParticipantId
                    ? 'Select a participant first'
                    : sessionsLoading
                      ? 'Loading sessions...'
                      : predictionSessions.length === 0
                        ? 'No prediction sessions available'
                        : 'Select a prediction session'}
                </option>

                {predictionSessions.map((session) => (
                  <option key={session.id} value={session.id}>
                    {formatDate(session.started_at)}
                  </option>
                ))}
              </select>

              {sessionsError && (
                <p className="text-sm text-red-600 mt-2">
                  {sessionsError}
                </p>
              )}
            </div>
          </div>

          {selectedParticipantId && !sessionsLoading && !sessionsError && (
            <p className="text-xs text-slate-500 mt-4">
              {predictionSessions.length} Prediction Mode session(s) available.
              {sessions.length - predictionSessions.length > 0 &&
                ` ${sessions.length - predictionSessions.length} Training session(s) excluded.`}
            </p>
          )}

          {selectedSession && (
            <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-4">
              <p className="text-xs text-blue-700 font-medium">
                Selected session
              </p>

              <p className="text-sm text-blue-900 mt-1">
                {formatDate(selectedSession.started_at)}
              </p>

              <p className="text-xs text-blue-700 mt-1">
                Mode: Prediction
              </p>
            </div>
          )}
        </section>

        {/* Loading predictions */}
        {predictionsLoading && (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
            <p className="text-sm text-slate-600">
              Loading saved prediction results...
            </p>
          </div>
        )}

        {/* Prediction error */}
        {predictionsError && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
            <h3 className="font-semibold text-red-800">
              Unable to load predictions
            </h3>

            <p className="text-sm text-red-700 mt-2">
              {predictionsError}
            </p>
          </div>
        )}

        {/* Empty prediction state */}
        {selectedSessionId &&
          !predictionsLoading &&
          !predictionsError &&
          predictions.length === 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
              <h3 className="font-semibold text-amber-900">
                No saved predictions found
              </h3>

              <p className="text-sm text-amber-800 mt-2">
                This session does not currently have saved prediction records.
              </p>
            </div>
          )}

        {/* Prediction summary */}
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            Prediction Results
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

            {/* Predicted confidence */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <p className="text-sm font-medium text-slate-500">
                Predicted Confidence
              </p>

              <div className="mt-4">
                {predictions.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {(['low', 'medium', 'high'] as const).map((level) => (
                      confidenceCounts[level] > 0 && (
                        <span
                          key={level}
                          className={`text-lg font-bold px-3 py-1 rounded-lg border ${getConfidenceStyle(level)}`}
                        >
                          {formatConfidence(level)} ({confidenceCounts[level]})
                        </span>
                      )
                    ))}
                  </div>
                ) : (
                  <p className="text-2xl font-bold text-slate-300">--</p>
                )}
              </div>

              <p className="text-xs text-slate-400 mt-3">
                Confidence categories across predicted tasks
              </p>
            </div>

            {/* Average probability */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <p className="text-sm font-medium text-slate-500">
                Average Prediction Probability
              </p>

              <p className="text-2xl font-bold text-slate-900 mt-4">
                {predictions.length > 0
                  ? formatProbability(averageProbability)
                  : '--'}
              </p>

              <p className="text-xs text-slate-400 mt-2">
                Average probability of the predicted class
              </p>
            </div>

            {/* Tasks analysed */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <p className="text-sm font-medium text-slate-500">
                Tasks Analysed
              </p>

              <p className="text-2xl font-bold text-slate-900 mt-4">
                {predictions.length > 0 ? predictions.length : '--'}
              </p>

              <p className="text-xs text-slate-400 mt-2">
                Number of saved task predictions
              </p>
            </div>
          </div>
        </section>

        {/* Individual task prediction results */}
        {predictions.length > 0 && (
          <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              Individual Task Predictions
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Predicted confidence for each banking task in the selected session.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mt-6">
              {predictions.map((prediction) => (
                <div
                  key={prediction.task_type}
                  className="border border-slate-200 rounded-xl p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-semibold text-slate-900 capitalize">
                      {prediction.task_type.replace(/_/g, ' ')}
                    </h3>

                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-lg border ${getConfidenceStyle(
                        prediction.predicted_confidence,
                      )}`}
                    >
                      {formatConfidence(prediction.predicted_confidence)}
                    </span>
                  </div>

                  <p className="text-2xl font-bold text-slate-900 mt-4">
                    {formatProbability(prediction.prediction_probability)}
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    Prediction probability
                  </p>

                  {/* Class probabilities */}
                  {prediction.class_probabilities && (
                    <div className="mt-4 space-y-2">
                      {Object.entries(prediction.class_probabilities).map(
                        ([label, probability]) => (
                          <div key={label}>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="capitalize text-slate-600">
                                {label}
                              </span>

                              <span className="font-medium text-slate-700">
                                {formatProbability(probability)}
                              </span>
                            </div>

                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-blue-500 rounded-full"
                                style={{
                                  width: `${Math.min(
                                    100,
                                    probability <= 1
                                      ? probability * 100
                                      : probability,
                                  )}%`,
                                }}
                              />
                            </div>
                          </div>
                        ),
                      )}
                    </div>
                  )}

                  {prediction.model_version && (
                    <p className="text-xs text-slate-400 mt-4">
                      Model version: {prediction.model_version}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Confidence categories */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Confidence Categories
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            The three confidence categories used in this research.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <div className="border border-slate-200 rounded-xl p-5">
              <span className="inline-block bg-red-50 text-red-700 text-sm font-semibold px-3 py-1 rounded-lg">
                Low
              </span>

              <p className="text-sm text-slate-600 mt-3">
                Lower predicted confidence in completing the banking task.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-5">
              <span className="inline-block bg-amber-50 text-amber-700 text-sm font-semibold px-3 py-1 rounded-lg">
                Medium
              </span>

              <p className="text-sm text-slate-600 mt-3">
                Moderate predicted confidence in completing the banking task.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-5">
              <span className="inline-block bg-emerald-50 text-emerald-700 text-sm font-semibold px-3 py-1 rounded-lg">
                High
              </span>

              <p className="text-sm text-slate-600 mt-3">
                Higher predicted confidence in completing the banking task.
              </p>
            </div>
          </div>
        </section>

        {/* Behavioural indicators */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Behavioural Indicators
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Behavioural measurements used by the confidence prediction model.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {[
              'Task completion time',
              'Error count',
              'Hesitation time',
              'Help click count',
              'Misclick count',
              'Form correction count',
              'Scroll count',
              'Mouse movement distance',
              'Mouse direction changes',
              'Mouse jitter score',
            ].map((metric) => (
              <div
                key={metric}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4"
              >
                <p className="text-sm font-medium text-slate-700">
                  {metric}
                </p>

                <p className="text-xs text-slate-400 mt-2">
                  Behavioural data is recorded during participant tasks.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* XAI section */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Explainable AI (XAI)
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Understand which behavioural features contribute to a model's
            confidence prediction.
          </p>

          {!predictions.some((prediction => prediction.explanation)) ? (
            <div className="mt-6 border border-dashed border-slate-300 rounded-xl p-8 text-center">
              <div className="mx-auto w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 text-xl">
                ✦
              </div>

              <h3 className="font-semibold text-slate-800 mt-4">
                Individual explanations are unavailable
              </h3>

              <p className="text-sm text-slate-500 max-w-lg mx-auto mt-2">
                The selected session contains saved predictions, but individual
                explanation data is not available for these records.
              </p>
            </div>
          ) : (
            <div className="space-y-5 mt-6">
              {predictions
                .filter((prediction) => prediction.explanation)
                .map((prediction) => (
                  <div
                    key={prediction.task_type}
                    className="border border-slate-200 rounded-xl p-5"
                  >
                    <h3 className="font-semibold text-slate-900 capitalize">
                      {prediction.task_type.replace(/_/g, ' ')}
                    </h3>

                    <p className="text-xs text-slate-500 mt-1">
                      Explanation method:{' '}
                      {prediction.explanation?.explanation_method ?? 'Not specified'}
                    </p>

                    {prediction.explanation?.feature_explanations?.length ? (
                      <div className="mt-4 space-y-3">
                        {prediction.explanation.feature_explanations.map(
                          (feature, index) => (
                            <div
                              key={`${feature.model_feature}-${index}`}
                              className="bg-slate-50 border border-slate-200 rounded-lg p-3"
                            >
                              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                                <p className="text-sm font-medium text-slate-700">
                                  {feature.feature}
                                </p>

                                <p
                                  className={`text-sm font-semibold ${
                                    feature.shap_value >= 0
                                      ? 'text-emerald-600'
                                      : 'text-red-600'
                                  }`}
                                >
                                  SHAP: {feature.shap_value.toFixed(4)}
                                </p>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                                <p className="text-xs text-slate-500">
                                  Feature value: {feature.feature_value}
                                </p>

                                <p className="text-xs text-slate-500">
                                  Direction: {feature.direction}
                                </p>
                              </div>
                            </div>
                          ),
                        )}
                      </div>
                    ) : (
                      <p className="text-sm text-slate-500 mt-4">
                        No feature-level explanation is available for this task.
                      </p>
                    )}
                  </div>
                ))}
            </div>
          )}
        </section>

        {/* Recommendations */}
        {predictions.some(
          (prediction) => prediction.recommendations?.length,
        ) && (
          <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              Recommendations
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Recommendations associated with the selected session's predictions.
            </p>

            <div className="space-y-4 mt-6">
              {predictions.map((prediction) =>
                prediction.recommendations?.map((recommendation, index) => (
                  <div
                    key={`${prediction.task_type}-${index}`}
                    className="border border-slate-200 rounded-xl p-5"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-3 py-1 rounded-lg">
                        {recommendation.category}
                      </span>

                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-lg ${
                          recommendation.priority === 'high'
                            ? 'bg-red-50 text-red-700'
                            : recommendation.priority === 'medium'
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {recommendation.priority.toUpperCase()} PRIORITY
                      </span>

                      <span className="text-xs text-slate-500 capitalize">
                        Task: {prediction.task_type.replace(/_/g, ' ')}
                      </span>
                    </div>

                    <h3 className="font-semibold text-slate-900 mt-3">
                      {recommendation.title}
                    </h3>

                    <p className="text-sm text-slate-600 mt-2">
                      {recommendation.reason}
                    </p>

                    <p className="text-sm text-blue-700 mt-3">
                      {recommendation.recommendation}
                    </p>
                  </div>
                )),
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

export default PredictionPage