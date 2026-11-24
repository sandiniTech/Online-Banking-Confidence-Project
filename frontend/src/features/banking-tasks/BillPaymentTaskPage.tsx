
import { useState, type FormEvent } from 'react'

import type {
  ConfidenceLevel,
  SessionMode,
  TaskResult,
  TaskBehaviourMetrics,
} from '../../types/models/session'

import { useBehaviourTracker } from '../tracking/useBehaviourTracker'
import TrackingDebugPanel from '../tracking/TrackingDebugPanel'
import LiveTrackingIndicator from '../tracking/LiveTrackingIndicator'

interface BillPaymentTaskPageProps {
  participantId: string
  onBack: () => void
  mode?: SessionMode
  onComplete?: (result: TaskResult) => void
}

function BillPaymentTaskPage({
  participantId,
  onBack,
  mode,
  onComplete,
}: BillPaymentTaskPageProps) {
  const [provider, setProvider] = useState('')
  const [accountNumber, setAccountNumber] = useState('')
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

  const handleReview = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMessage('')

    const paymentAmount = Number(amount)

    if (
      !provider ||
      !accountNumber.trim() ||
      !amount.trim() ||
      !reference.trim()
    ) {
      recordError()
      setErrorMessage('Please complete all the required fields.')
      return
    }

    if (!/^[A-Za-z0-9-]{5,20}$/.test(accountNumber.trim())) {
      recordError()
      setErrorMessage(
        'Please enter a valid bill reference containing 5 to 20 letters or digits.'
      )
      return
    }

    if (!Number.isFinite(paymentAmount) || paymentAmount <= 0) {
      recordError()
      setErrorMessage(
        'Please enter a valid payment amount greater than zero.'
      )
      return
    }

    if (paymentAmount > availableBalance) {
      recordError()
      setErrorMessage(
        'The payment amount exceeds the available balance.'
      )
      return
    }

    setReviewing(true)
  }

  const handleConfirmPayment = () => {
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
        taskId: 'bill',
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
    <div ref={containerRef} className="mx-auto max-w-5xl space-y-6">
      {!completed && (
        <LiveTrackingIndicator
          elapsedSeconds={elapsedSeconds}
          jitterScore={jitterScore}
        />
      )}

      {completed ? (
        <>
          <div className="mx-auto max-w-2xl space-y-6">
            <div className="rounded-xl border border-green-200 bg-green-50 p-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700">
                ✓
              </div>

              <h1 className="mt-5 text-2xl font-bold text-slate-900">
                Bill Payment Successful!
              </h1>

              <p className="mt-2 text-sm text-slate-600">
                Your simulated bill payment has been completed successfully.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Payment Summary
              </h2>

              <div className="mt-5 space-y-4 text-sm">
                <div>
                  <p className="text-slate-500">Service Provider</p>
                  <p className="mt-1 font-semibold text-slate-900">{provider}</p>
                </div>

                <div>
                  <p className="text-slate-500">Bill Reference</p>
                  <p className="mt-1 font-semibold text-slate-900">
                    {accountNumber}
                  </p>
                </div>

                <div>
                  <p className="text-slate-500">Payment Amount</p>
                  <p className="mt-1 text-xl font-bold text-slate-900">
                    LKR {Number(amount).toLocaleString('en-LK', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </div>

                <div>
                  <p className="text-slate-500">Payment Reference</p>
                  <p className="mt-1 font-semibold text-slate-900">{reference}</p>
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
                  <p className="text-slate-500">Validation Errors</p>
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
          </div>

          <TrackingDebugPanel metrics={trackedMetrics} />

          <button
            type="button"
            onClick={handleContinue}
            disabled={!trackedMetrics || (mode === 'training' && !confidence)}
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Complete Banking Tasks
          </button>
        </>
      ) : (
        <>
          <div>
            <p className="text-sm font-medium text-blue-600">
              BANKING TASK 06
            </p>

            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              Bill Payment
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
              Please make a simulated utility bill payment by selecting
              a service provider and entering the required bill information.
              Review the payment details before confirming.
            </p>

            <p className="mt-3 text-xs text-blue-700">
              This is a simulated banking environment. No real bill will
              be paid and no money will be transferred.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Bill Payment Details
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enter the information required to make your payment.
            </p>

            <div className="mt-6 rounded-lg bg-slate-900 p-5 text-white">
              <p className="text-sm text-slate-300">Payment From</p>
              <p className="mt-2 font-semibold">Savings Account</p>
              <p className="mt-1 text-sm tracking-wider">XXXX XXXX 4582</p>

              <div className="mt-5 border-t border-slate-700 pt-4">
                <p className="text-sm text-slate-300">Available Balance</p>
                <p className="mt-2 text-2xl font-bold">LKR 125,450.75</p>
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
                    htmlFor="provider"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Select Service Provider
                  </label>

                  <select
                    id="provider"
                    value={provider}
                    onChange={(e) => setProvider(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">Choose a service provider</option>
                    <option value="Ceylon Electricity Board">
                      Ceylon Electricity Board
                    </option>
                    <option value="National Water Supply and Drainage Board">
                      National Water Supply and Drainage Board
                    </option>
                    <option value="Dialog">Dialog</option>
                    <option value="SLT-MOBITEL">SLT-MOBITEL</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="accountNumber"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Bill Reference / Account Number
                  </label>

                  <input
                    id="accountNumber"
                    type="text"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    placeholder="Enter bill reference or account number"
                    maxLength={20}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                  <p className="mt-2 text-xs text-slate-400">
                    Enter a fictional bill reference containing 5 to 20 letters or digits.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="amount"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Payment Amount (LKR)
                  </label>

                  <input
                    id="amount"
                    type="number"
                    min="0.01"
                    max={availableBalance}
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter payment amount"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reference"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Payment Description
                  </label>

                  <input
                    id="reference"
                    type="text"
                    value={reference}
                    onChange={(e) => setReference(e.target.value)}
                    placeholder="Example: Monthly electricity bill"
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
                  Review Payment
                </button>
              </form>
            ) : (
              <div className="mt-6 space-y-5">
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-5">
                  <h3 className="font-semibold text-amber-900">
                    Review Your Payment
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-amber-800">
                    Please check the payment information below before
                    confirming the simulated bill payment.
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 p-5">
                  <div className="space-y-4 text-sm">
                    <div>
                      <p className="text-slate-500">Service Provider</p>
                      <p className="mt-1 font-semibold text-slate-900">{provider}</p>
                    </div>

                    <div>
                      <p className="text-slate-500">Bill Reference</p>
                      <p className="mt-1 font-semibold text-slate-900">{accountNumber}</p>
                    </div>

                    <div>
                      <p className="text-slate-500">Payment Amount</p>
                      <p className="mt-1 text-xl font-bold text-slate-900">
                        LKR {Number(amount).toLocaleString('en-LK', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-500">Payment Description</p>
                      <p className="mt-1 font-semibold text-slate-900">{reference}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleConfirmPayment}
                    className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Confirm Payment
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
                <p className="font-semibold">Bill Payment Help</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Select one of the available service providers.</li>
                  <li>Enter a fictional bill reference containing 5 to 20 letters or digits.</li>
                  <li>Enter a payment amount greater than zero and within the available balance.</li>
                  <li>Enter a short payment description.</li>
                  <li>Review the details before confirming the payment.</li>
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
        </>
      )}
    </div>
  )
}

export default BillPaymentTaskPage
