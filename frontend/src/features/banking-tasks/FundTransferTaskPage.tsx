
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

interface FundTransferTaskPageProps {
  participantId: string
  onBack: () => void
  mode?: SessionMode
  onComplete?: (result: TaskResult) => void
}

const beneficiaries = [
  {
    id: 'B001',
    name: 'Alex Fernando',
    bank: 'Commercial Bank',
    accountNumber: '123456789012',
  },
  {
    id: 'B002',
    name: 'Sarah Perera',
    bank: 'Bank of Ceylon',
    accountNumber: '987654321098',
  },
  {
    id: 'B003',
    name: 'Daniel Silva',
    bank: "People's Bank",
    accountNumber: '456789012345',
  },
]

function FundTransferTaskPage({
  participantId,
  onBack,
  mode,
  onComplete,
}: FundTransferTaskPageProps) {
  const [beneficiaryId, setBeneficiaryId] = useState('')
  const [amount, setAmount] = useState('')
  const [reference, setReference] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [reviewing, setReviewing] = useState(false)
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

  const availableBalance = 125450.75

  const selectedBeneficiary = beneficiaries.find(
    (beneficiary) => beneficiary.id === beneficiaryId
  )

  const handleReview = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMessage('')

    const transferAmount = Number(amount)

    if (!beneficiaryId || !amount.trim() || !reference.trim()) {
      recordError()
      setErrorMessage('Please complete all the required fields.')
      return
    }

    if (!Number.isFinite(transferAmount) || transferAmount <= 0) {
      recordError()
      setErrorMessage(
        'Please enter a valid transfer amount greater than zero.'
      )
      return
    }

    if (transferAmount > availableBalance) {
      recordError()
      setErrorMessage(
        'The transfer amount exceeds the available balance.'
      )
      return
    }

    if (!selectedBeneficiary) {
      recordError()
      setErrorMessage('Please select a valid beneficiary.')
      return
    }

    setReviewing(true)
  }

  const handleConfirmTransfer = () => {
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
        taskId: 'transfer',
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
              Transfer Successful!
            </h1>

            <p className="mt-2 text-sm text-slate-600">
              The simulated fund transfer has been completed successfully.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Transaction Summary
            </h2>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="text-slate-500">Transfer Amount</p>
                <p className="mt-1 text-xl font-bold text-slate-900">
                  LKR {Number(amount).toLocaleString('en-LK', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Beneficiary</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {selectedBeneficiary?.name}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Bank</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {selectedBeneficiary?.bank}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Account Number</p>
                <p className="mt-1 font-semibold text-slate-900">
                  ••••••{selectedBeneficiary?.accountNumber.slice(-4)}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Reference</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {reference}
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
                  {trackedMetrics?.taskCompletionTimeSec ?? 0}s
                </p>
              </div>

              <div>
                <p className="text-slate-500">Errors</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {trackedMetrics?.errorCount ?? 0}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Status</p>
                <p className="mt-1 font-semibold text-green-700">
                  Successfully completed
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
              BANKING TASK 04
            </p>

            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              Fund Transfer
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
              Please transfer a specified amount from your savings account
              to one of the available beneficiaries. Review the details
              carefully before confirming the transfer.
            </p>

            <p className="mt-3 text-xs text-blue-700">
              This is a simulated banking environment. No real money will
              be transferred.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Transfer Details
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enter the information required to make a transfer.
            </p>

            <div className="mt-6 rounded-lg bg-slate-900 p-5 text-white">
              <p className="text-sm text-slate-300">Transfer From</p>
              <p className="mt-2 font-semibold">Savings Account</p>
              <p className="mt-1 text-sm tracking-wider">
                XXXX XXXX 4582
              </p>

              <div className="mt-5 border-t border-slate-700 pt-4">
                <p className="text-sm text-slate-300">
                  Available Balance
                </p>
                <p className="mt-2 text-2xl font-bold">
                  LKR 125,450.75
                </p>
              </div>
            </div>

            {!reviewing ? (
              <form
                onSubmit={handleReview}
                noValidate
                className="mt-6 space-y-5"
              >

                <div>
                  <label
                    htmlFor="beneficiary"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Select Beneficiary
                  </label>

                  <select
                    id="beneficiary"
                    value={beneficiaryId}
                    onChange={(e) => setBeneficiaryId(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">Choose a beneficiary</option>

                    {beneficiaries.map((beneficiary) => (
                      <option key={beneficiary.id} value={beneficiary.id}>
                        {beneficiary.name} - {beneficiary.bank}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedBeneficiary && (
                  <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
                    <p className="text-sm font-semibold text-blue-900">
                      Beneficiary Account Details
                    </p>

                    <p className="mt-2 text-sm text-blue-800">
                      Bank: {selectedBeneficiary.bank}
                    </p>

                    <p className="mt-1 text-sm text-blue-800">
                      Account: ••••••{selectedBeneficiary.accountNumber.slice(-4)}
                    </p>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="amount"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Transfer Amount (LKR)
                  </label>

                  <input
                    id="amount"
                    type="number"
                    min="0.01"
                    max={availableBalance}
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter transfer amount"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reference"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Payment Reference
                  </label>

                  <input
                    id="reference"
                    type="text"
                    value={reference}
                    onChange={(e) => setReference(e.target.value)}
                    placeholder="Example: Monthly expenses"
                    maxLength={50}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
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
                  Review Transfer
                </button>

              </form>
            ) : (
              <div className="mt-6 space-y-5">

                <div className="rounded-lg border border-amber-200 bg-amber-50 p-5">
                  <h3 className="font-semibold text-amber-900">
                    Review Your Transfer
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-amber-800">
                    Please check the transaction information below before
                    confirming the simulated transfer.
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 p-5">
                  <div className="space-y-4 text-sm">

                    <div>
                      <p className="text-slate-500">From</p>
                      <p className="mt-1 font-semibold text-slate-900">
                        Savings Account - XXXX XXXX 4582
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-500">To</p>
                      <p className="mt-1 font-semibold text-slate-900">
                        {selectedBeneficiary?.name}
                      </p>
                      <p className="mt-1 text-slate-600">
                        {selectedBeneficiary?.bank}
                      </p>
                      <p className="mt-1 text-slate-600">
                        Account ending in {selectedBeneficiary?.accountNumber.slice(-4)}
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-500">Transfer Amount</p>
                      <p className="mt-1 text-xl font-bold text-slate-900">
                        LKR {Number(amount).toLocaleString('en-LK', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-500">Payment Reference</p>
                      <p className="mt-1 font-semibold text-slate-900">
                        {reference}
                      </p>
                    </div>

                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleConfirmTransfer}
                    className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Confirm Transfer
                  </button>

                  <button
                    type="button"
                    onClick={() => setReviewing(false)}
                    className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                  >
                    Edit Details
                  </button>
                </div>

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
                <p className="font-semibold">Fund Transfer Help</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Select one of the available beneficiaries.</li>
                  <li>Check the beneficiary's bank and masked account details.</li>
                  <li>Enter a transfer amount greater than zero.</li>
                  <li>Make sure the amount does not exceed the available balance.</li>
                  <li>Enter a short payment reference.</li>
                  <li>Review all transfer details before confirming.</li>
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

export default FundTransferTaskPage
