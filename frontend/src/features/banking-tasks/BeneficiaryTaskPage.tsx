
import { useState } from 'react'
import type { FormEvent } from 'react'

import type {
  SessionMode,
  ConfidenceLevel,
  TaskResult,
  TaskBehaviourMetrics,
} from '../../types/models/session'

import { useBehaviourTracker } from '../tracking/useBehaviourTracker'
import TrackingDebugPanel from '../tracking/TrackingDebugPanel'
import LiveTrackingIndicator from '../tracking/LiveTrackingIndicator'

interface BeneficiaryTaskPageProps {
  participantId: string
  onBack: () => void
  mode?: SessionMode
  onComplete?: (result: TaskResult) => void
}

function BeneficiaryTaskPage({
  participantId,
  onBack,
  mode,
  onComplete,
}: BeneficiaryTaskPageProps) {
  const [beneficiaryName, setBeneficiaryName] = useState('')
  const [bank, setBank] = useState('')
  const [accountNumber, setAccountNumber] = useState('')
  const [branch, setBranch] = useState('')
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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMessage('')

    if (
      !beneficiaryName.trim() ||
      !bank ||
      !accountNumber.trim() ||
      !branch
    ) {
      recordError()
      setErrorMessage('Please complete all the required fields.')
      return
    }

    if (!/^\d{10,16}$/.test(accountNumber.trim())) {
      recordError()
      setErrorMessage(
        'Please enter an account number containing 10 to 16 digits.'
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
        taskId: 'beneficiary',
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
              Beneficiary Added Successfully!
            </h1>

            <p className="mt-2 text-sm text-slate-600">
              The new beneficiary has been added to the simulated banking system.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Beneficiary Summary
            </h2>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="text-slate-500">Beneficiary Name</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {beneficiaryName}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Bank</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {bank}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Account Number</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {`••••••${accountNumber.slice(-4)}`}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Branch</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {branch}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Participant</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {participantId}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Status</p>
                <p className="mt-1 font-semibold text-green-700">
                  Successfully completed
                </p>
              </div>

              <div>
                <p className="text-slate-500">Completion Time</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {trackedMetrics?.taskCompletionTimeSec ?? 0}s
                </p>
              </div>

              <div>
                <p className="text-slate-500">Errors</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {trackedMetrics?.errorCount ?? 0}
                </p>
              </div>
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
                Your task performance has been recorded for confidence prediction.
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
              BANKING TASK 03
            </p>

            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              Add Beneficiary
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
              Please add a new beneficiary by entering the required account
              information. Review the details before submitting the form.
            </p>

            <p className="mt-3 text-xs text-blue-700">
              This is a simulated banking environment. Use only the fictional
              demonstration information provided for this task.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="border-b border-slate-100 pb-5">
              <h2 className="text-lg font-semibold text-slate-900">
                New Beneficiary Details
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Enter the beneficiary's banking information below.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 space-y-5"
            >

              <div>
                <label
                  htmlFor="beneficiaryName"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Beneficiary Name
                </label>

                <input
                  id="beneficiaryName"
                  type="text"
                  value={beneficiaryName}
                  onChange={(e) => setBeneficiaryName(e.target.value)}
                  placeholder="Enter beneficiary name"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="bank"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Select Bank
                </label>

                <select
                  id="bank"
                  value={bank}
                  onChange={(e) => {
                    setBank(e.target.value)
                    setBranch('')
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">Choose a bank</option>
                  <option value="Bank of Ceylon">Bank of Ceylon</option>
                  <option value="People's Bank">People's Bank</option>
                  <option value="Commercial Bank">Commercial Bank</option>
                  <option value="Hatton National Bank">Hatton National Bank</option>
                  <option value="Sampath Bank">Sampath Bank</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="accountNumber"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Account Number
                </label>

                <input
                  id="accountNumber"
                  type="text"
                  inputMode="numeric"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  placeholder="Enter 10–16 digit account number"
                  maxLength={16}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <p className="mt-2 text-xs text-slate-400">
                  Enter a fictional account number containing 10 to 16 digits.
                </p>
              </div>

              <div>
                <label
                  htmlFor="branch"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Branch
                </label>

                <select
                  id="branch"
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  disabled={!bank}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
                >
                  <option value="">Select a branch</option>
                  <option value="Colombo Main Branch">Colombo Main Branch</option>
                  <option value="Negombo Branch">Negombo Branch</option>
                  <option value="Kandy Branch">Kandy Branch</option>
                  <option value="Galle Branch">Galle Branch</option>
                </select>

                {!bank && (
                  <p className="mt-2 text-xs text-slate-400">
                    Select a bank before choosing a branch.
                  </p>
                )}
              </div>

              {errorMessage && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  {errorMessage}
                </div>
              )}

              <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Add Beneficiary
                </button>

                <button
                  type="button"
                  onClick={onBack}
                  className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>
              </div>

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
                <p className="font-semibold">Add Beneficiary Help</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Enter the name of the new beneficiary.</li>
                  <li>Select the bank where the beneficiary holds the account.</li>
                  <li>Enter a fictional account number containing 10 to 16 digits.</li>
                  <li>Select a branch after choosing the bank.</li>
                  <li>Check that all the information is correct.</li>
                  <li>Select Add Beneficiary to complete the task.</li>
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

export default BeneficiaryTaskPage
