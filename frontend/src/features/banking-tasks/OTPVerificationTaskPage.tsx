
import { useState } from 'react'
import type { FormEvent } from 'react'

import type {
  ConfidenceLevel,
  SessionMode,
  TaskResult,
  TaskBehaviourMetrics,
} from '../../types/models/session'

import { useBehaviourTracker } from '../tracking/useBehaviourTracker'
import TrackingDebugPanel from '../tracking/TrackingDebugPanel'
import LiveTrackingIndicator from '../tracking/LiveTrackingIndicator'

interface OTPVerificationTaskPageProps {
  participantId: string
  onBack: () => void
  mode?: SessionMode
  onComplete?: (result: TaskResult) => void
}

function OTPVerificationTaskPage({
  participantId,
  onBack,
  mode,
  onComplete,
}: OTPVerificationTaskPageProps) {
  const [otp, setOtp] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [completed, setCompleted] = useState(false)
  const [confidence, setConfidence] = useState<ConfidenceLevel | ''>('')
  const [trackedMetrics, setTrackedMetrics] =
    useState<TaskBehaviourMetrics | null>(null)
  const [showHelp, setShowHelp] = useState(false)

  const {
    containerRef,
    recordError,
    recordHelpClick,
    finishTracking,
    elapsedSeconds,
    jitterScore,
  } = useBehaviourTracker()

  const demoOTP = '482916'

  const handleVerify = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMessage('')

    if (!/^\d{6}$/.test(otp)) {
      recordError()
      setErrorMessage('Please enter a valid six-digit OTP.')
      return
    }

    if (otp !== demoOTP) {
      recordError()
      setErrorMessage('Incorrect OTP. Please check the code and try again.')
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
        taskId: 'otp',
        participantId,
        mode,
        metrics: trackedMetrics,
        ...(mode === 'training' && confidence
          ? { selfConfidenceRating: confidence }
          : {}),
      }

      onComplete(result)
    } else {
      onBack()
    }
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
              OTP Verified Successfully!
            </h1>

            <p className="mt-2 text-sm text-slate-600">
              You have successfully verified the simulated banking transaction.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Verification Summary
            </h2>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="text-slate-500">Transaction</p>
                <p className="mt-1 font-semibold text-slate-900">
                  Fund Transfer
                </p>
              </div>

              <div>
                <p className="text-slate-500">Transaction Amount</p>
                <p className="mt-1 font-semibold text-slate-900">
                  LKR 5,000.00
                </p>
              </div>

              <div>
                <p className="text-slate-500">Verification Method</p>
                <p className="mt-1 font-semibold text-slate-900">
                  One-Time Password (OTP)
                </p>
              </div>

              <div>
                <p className="text-slate-500">Participant</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {participantId}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Completion Time</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {trackedMetrics?.taskCompletionTimeSec ?? 0} seconds
                </p>
              </div>

              <div>
                <p className="text-slate-500">Incorrect Attempts</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {trackedMetrics?.errorCount ?? 0}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Status</p>
                <p className="mt-1 font-semibold text-green-700">
                  Successfully verified
                </p>
              </div>
            </div>
          </div>

          {mode === 'training' && (
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-900">
                How confident did you feel?
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Select the confidence level that best describes how you felt
                while completing this task.
              </p>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {(['Low', 'Medium', 'High'] as ConfidenceLevel[]).map(
                  (level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setConfidence(level)}
                      className={`rounded-lg border px-3 py-3 text-sm font-semibold transition ${
                        confidence === level
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-slate-200 text-slate-600 hover:border-blue-300'
                      }`}
                    >
                      {level}
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {mode === 'prediction' && (
            <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
              <p className="text-sm text-blue-800">
                Your task has been recorded. You do not need to provide a
                confidence rating in Prediction Mode.
              </p>
            </div>
          )}

          <TrackingDebugPanel metrics={trackedMetrics} />

          <button
            type="button"
            onClick={handleContinue}
            disabled={!trackedMetrics || (mode === 'training' && !confidence)}
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Continue to Next Task
          </button>
        </div>
      ) : (
        <div className="mx-auto max-w-5xl space-y-6">
          <div>
            <p className="text-sm font-medium text-blue-600">
              BANKING TASK 05
            </p>

            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              OTP Verification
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
              Please verify the simulated fund transfer by entering the
              six-digit One-Time Password (OTP) provided below.
            </p>

            <p className="mt-3 text-xs text-blue-700">
              This is a simulated banking environment. The OTP is fictional
              and is not connected to any real banking service.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="border-b border-slate-100 pb-5">
              <h2 className="text-lg font-semibold text-slate-900">
                Transaction Verification
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Review the transaction details before verifying.
              </p>
            </div>

            <div className="mt-6 rounded-lg bg-slate-50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-slate-500">
                    Transaction Type
                  </p>
                  <p className="mt-1 font-semibold text-slate-900">
                    Fund Transfer
                  </p>
                </div>

                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                  Pending Verification
                </span>
              </div>

              <div className="mt-5">
                <p className="text-sm text-slate-500">
                  Transfer Amount
                </p>
                <p className="mt-1 text-2xl font-bold text-slate-900">
                  LKR 5,000.00
                </p>
              </div>

              <div className="mt-5">
                <p className="text-sm text-slate-500">
                  Beneficiary
                </p>
                <p className="mt-1 font-semibold text-slate-900">
                  Alex Fernando
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-blue-100 bg-blue-50 p-5">
              <h3 className="font-semibold text-blue-900">
                Demonstration OTP
              </h3>

              <p className="mt-2 text-sm text-blue-800">
                Use the following fictional OTP to complete this task:
              </p>

              <p className="mt-3 text-2xl font-bold tracking-[0.4em] text-blue-700">
                482916
              </p>
            </div>

            <form
              onSubmit={handleVerify}
              noValidate
              className="mt-6 space-y-5"
            >
              <div>
                <label
                  htmlFor="otp"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Enter Six-Digit OTP
                </label>

                <input
                  id="otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => {
                    setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))
                    setErrorMessage('')
                  }}
                  placeholder="Enter OTP"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-center text-xl font-semibold tracking-[0.5em] outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <p className="mt-2 text-xs text-slate-400">
                  Enter the six-digit demonstration code shown above.
                </p>
              </div>

              {errorMessage && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Verify OTP
              </button>
            </form>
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
                <p className="font-semibold">OTP Verification Help</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Review the simulated transaction details.</li>
                  <li>Locate the six-digit demonstration OTP displayed on the page.</li>
                  <li>Enter all six digits in the OTP field.</li>
                  <li>Select Verify OTP to submit your code.</li>
                  <li>If the code is incorrect, check it and try again.</li>
                </ul>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onBack}
            className="text-sm font-medium text-slate-500 hover:text-blue-600"
          >
            ← Back to Data Collection
          </button>
        </div>
      )}
    </div>
  )
}

export default OTPVerificationTaskPage
