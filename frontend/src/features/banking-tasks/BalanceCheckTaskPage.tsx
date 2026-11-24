
import { useState } from 'react'

import type {
  SessionMode,
  ConfidenceLevel,
  TaskResult,
  TaskBehaviourMetrics,
} from '../../types/models/session'

import { useBehaviourTracker } from '../tracking/useBehaviourTracker'
import TrackingDebugPanel from '../tracking/TrackingDebugPanel'
import LiveTrackingIndicator from '../tracking/LiveTrackingIndicator'

interface BalanceCheckTaskPageProps {
  participantId: string
  onBack: () => void
  mode?: SessionMode
  onComplete?: (result: TaskResult) => void
}

function BalanceCheckTaskPage({
  participantId,
  onBack,
  mode,
  onComplete,
}: BalanceCheckTaskPageProps) {
  const [balanceViewed, setBalanceViewed] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [confidence, setConfidence] = useState<ConfidenceLevel | ''>('')
  const [trackedMetrics, setTrackedMetrics] =
    useState<TaskBehaviourMetrics | null>(null)
  const [showHelp, setShowHelp] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const {
    containerRef,
    recordError,
    recordHelpClick,
    finishTracking,
    elapsedSeconds,
    jitterScore,
  } = useBehaviourTracker()

  const handleViewBalance = () => {
    setBalanceViewed(true)
    setErrorMessage('')
  }

  const handleConfirmCompletion = () => {
    if (!balanceViewed) {
      recordError()
      setErrorMessage(
        'Please view your account balance before confirming task completion.'
      )
      return
    }

    const metrics = finishTracking(true)

    setTrackedMetrics(metrics)
    setCompleted(true)
  }

  const handleContinue = () => {
    if (!trackedMetrics) return

    if (mode === 'training' && !confidence) {
      return
    }

    if (mode && onComplete) {
      const result: TaskResult = {
        taskId: 'balance',
        participantId,
        mode,
        metrics: trackedMetrics,
        ...(mode === 'training' && confidence
          ? { selfConfidenceRating: confidence }
          : {}),
      }

      onComplete(result)
      return
    }

    onBack()
  }

  return (
    <div ref={containerRef}>
      {!completed && (
        <LiveTrackingIndicator
          elapsedSeconds={elapsedSeconds}
          jitterScore={jitterScore}
        />
      )}

      {completed ? (
        <div className="mx-auto max-w-2xl space-y-6">
          <div className="rounded-xl border border-green-200 bg-green-50 p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700">
              ✓
            </div>

            <h1 className="mt-5 text-2xl font-bold text-slate-900">
              Task Completed!
            </h1>

            <p className="mt-2 text-sm text-slate-600">
              You have successfully viewed the account balance in the simulated
              banking system.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Task Summary
            </h2>

            <p className="mt-3 text-sm text-slate-600">
              Task: Balance Inquiry
            </p>

            <p className="mt-2 text-sm text-slate-600">
              Participant: {participantId}
            </p>

            <p className="mt-2 text-sm text-slate-600">
              Status: Successfully completed
            </p>

            <div className="mt-5 rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-500">
                Completion Time
              </p>

              <p className="mt-2 text-2xl font-bold text-slate-900">
                {trackedMetrics?.taskCompletionTimeSec ?? 0}s
              </p>
            </div>
          </div>

          {mode === 'training' && (
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Confidence Self-Rating
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                How confident did you feel while completing this task?
              </p>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {(['Low', 'Medium', 'High'] as ConfidenceLevel[]).map(
                  (level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setConfidence(level)}
                      className={`rounded-lg border px-3 py-3 text-sm font-semibold transition ${
                        confidence === level
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-slate-200 text-slate-600 hover:border-blue-300'
                      }`}
                    >
                      {level}
                    </button>
                  )
                )}
              </div>

              <p className="mt-3 text-xs text-slate-400">
                Select the option that best reflects your experience.
              </p>
            </div>
          )}

          {mode === 'prediction' && (
            <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
              <h2 className="font-semibold text-blue-900">
                Task Successfully Completed
              </h2>

              <p className="mt-2 text-sm text-blue-800">
                Your task performance has been recorded for confidence
                prediction.
              </p>
            </div>
          )}

          <TrackingDebugPanel metrics={trackedMetrics} />

          <button
            type="button"
            onClick={handleContinue}
            disabled={!trackedMetrics || (mode === 'training' && !confidence)}
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {mode ? 'Continue to Next Task →' : 'Return to Data Collection'}
          </button>
        </div>
      ) : (
        <div className="mx-auto max-w-5xl space-y-6">
          <div>
            <p className="text-sm font-medium text-blue-600">
              BANKING TASK 02
            </p>

            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              Balance Inquiry
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Participant: {participantId}
            </p>
          </div>

          <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
            <h2 className="font-semibold text-blue-900">
              Task Instructions
            </h2>

            <p className="mt-2 text-sm leading-6 text-blue-800">
              Please access the account overview and find the available balance
              of the demonstration account.
            </p>

            <p className="mt-3 text-xs text-blue-700">
              This is a simulated banking environment using fictional account
              information.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
              <div>
                <p className="text-sm text-slate-500">
                  Welcome back
                </p>

                <h2 className="mt-1 text-xl font-bold text-slate-900">
                  Demo Customer
                </h2>
              </div>

              <div className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                SecureBank
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm font-medium text-slate-500">
                Account Overview
              </p>

              <div className="mt-4 rounded-xl bg-slate-900 p-6 text-white">
                <p className="text-sm text-slate-300">
                  Savings Account
                </p>

                <p className="mt-2 text-lg font-semibold tracking-wider">
                  XXXX XXXX 4582
                </p>

                <div className="mt-6">
                  <p className="text-sm text-slate-300">
                    Available Balance
                  </p>

                  <p className="mt-2 text-3xl font-bold">
                    {balanceViewed ? 'LKR 125,450.75' : '••••••••'}
                  </p>
                </div>

                {!balanceViewed && (
                  <p className="mt-3 text-xs text-slate-300">
                    Select "View Balance" to reveal the available balance.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 p-4">
                <p className="text-sm text-slate-500">
                  Account Type
                </p>

                <p className="mt-2 font-semibold text-slate-900">
                  Savings
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 p-4">
                <p className="text-sm text-slate-500">
                  Account Status
                </p>

                <p className="mt-2 font-semibold text-green-700">
                  Active
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {!balanceViewed ? (
                <button
                  type="button"
                  onClick={handleViewBalance}
                  className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  View Balance
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleConfirmCompletion}
                  className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Confirm Task Completion
                </button>
              )}
            </div>

            {errorMessage && (
              <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {errorMessage}
              </div>
            )}
          </div>

          <div>
            <button
              type="button"
              onClick={() => {
                if (!showHelp) {
                  recordHelpClick()
                }
                setShowHelp((previous) => !previous)
              }}
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              {showHelp ? 'Hide help' : 'Need help?'}
            </button>

            {showHelp && (
              <div className="mt-3 rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm text-blue-900">
                <p className="font-semibold">Balance Inquiry Help</p>

                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Locate the Account Overview section.</li>
                  <li>Find the Savings Account displayed on the page.</li>
                  <li>Select View Balance to reveal the available balance.</li>
                  <li>Read the displayed balance carefully.</li>
                  <li>
                    Select Confirm Task Completion when you have viewed the
                    balance.
                  </li>
                </ul>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onBack}
            className="block text-sm font-medium text-slate-500 hover:text-blue-600"
          >
            ← Back to Data Collection
          </button>
        </div>
      )}
    </div>
  )
}

export default BalanceCheckTaskPage
