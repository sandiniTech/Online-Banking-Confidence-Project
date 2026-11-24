
import { useState } from 'react'
import LoginTaskPage from '../banking-tasks/LoginTaskPage'
import BalanceCheckTaskPage from '../banking-tasks/BalanceCheckTaskPage'
import BeneficiaryTaskPage from '../banking-tasks/BeneficiaryTaskPage'
import FundTransferTaskPage from '../banking-tasks/FundTransferTaskPage'
import OTPVerificationTaskPage from '../banking-tasks/OTPVerificationTaskPage'
import BillPaymentTaskPage from '../banking-tasks/BillPaymentTaskPage'

const tasks = [
  {
    id: 'login',
    name: 'Login',
    description: 'Access an online banking account.',
  },
  {
    id: 'balance',
    name: 'Balance Inquiry',
    description: 'Check the available account balance.',
  },
  {
    id: 'beneficiary',
    name: 'Beneficiary',
    description: 'Add or manage a bank beneficiary.',
  },
  {
    id: 'transfer',
    name: 'Fund Transfer',
    description: 'Transfer money between accounts.',
  },
  {
    id: 'otp',
    name: 'OTP Verification',
    description: 'Verify a transaction using an OTP.',
  },
  {
    id: 'bill',
    name: 'Bill Payment',
    description: 'Make an online bill payment.',
  },
]

function DataCollectionPage() {
  const [participantId, setParticipantId] = useState('')
  const [selectedTask, setSelectedTask] = useState('')
  const [sessionStarted, setSessionStarted] = useState(false)

  const selectedTaskDetails = tasks.find(
    (task) => task.id === selectedTask
  )

  const handleStart = () => {
    if (!participantId.trim() || !selectedTask) return
    setSessionStarted(true)
  }

  // Open the interactive Login Task screen
  if (sessionStarted && selectedTask === 'login') {
    return (
      <LoginTaskPage
        participantId={participantId}
        onBack={() => setSessionStarted(false)}
      />
    )
  }

  // Open the interactive Balance Inquiry screen
  if (sessionStarted && selectedTask === 'balance') {
    return (
      <BalanceCheckTaskPage
        participantId={participantId}
        onBack={() => setSessionStarted(false)}
      />
    )
  }

  // Open the interactive Add Beneficiary screen
  if (sessionStarted && selectedTask === 'beneficiary') {
    return (
      <BeneficiaryTaskPage
        participantId={participantId}
        onBack={() => setSessionStarted(false)}
      />
    )
  }

  // Open the interactive Fund Transfer screen
  if (sessionStarted && selectedTask === 'transfer') {
    return (
      <FundTransferTaskPage
        participantId={participantId}
        onBack={() => setSessionStarted(false)}
      />
    )
  }

  // Open the interactive OTP Verification screen
  if (sessionStarted && selectedTask === 'otp') {
    return (
      <OTPVerificationTaskPage
        participantId={participantId}
        onBack={() => setSessionStarted(false)}
      />
    )
  }

  // Open the interactive Bill Payment screen
  if (sessionStarted && selectedTask === 'bill') {
    return (
      <BillPaymentTaskPage
        participantId={participantId}
        onBack={() => setSessionStarted(false)}
      />
    )
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <section>
        <p className="text-sm font-medium text-blue-600">
          RESEARCH MODULE
        </p>

        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          Data Collection
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Manage participant sessions and collect banking task
          performance data.
        </p>
      </section>

      {/* Session Progress */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              Research Session Progress
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Each participant completes all six banking tasks.
            </p>
          </div>

          <span className="w-fit rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600">
            0 / 6 Tasks Completed
          </span>
        </div>

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-0 rounded-full bg-blue-600" />
        </div>
      </section>

      {/* Participant Information */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Participant Information
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Enter the anonymous participant code for this session.
        </p>

        <div className="mt-5 max-w-md">
          <label
            htmlFor="participantId"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Participant ID
          </label>

          <input
            id="participantId"
            type="text"
            value={participantId}
            onChange={(e) => {
              setParticipantId(e.target.value)
              setSessionStarted(false)
            }}
            placeholder="Example: P001"
            disabled={sessionStarted}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
          />

          <p className="mt-2 text-xs text-slate-400">
            Use anonymous codes instead of participant names.
          </p>
        </div>
      </section>

      {/* Banking Task Selection */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Select Banking Task
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Choose the task to be completed by the participant.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {tasks.map((task, index) => (
            <button
              key={task.id}
              type="button"
              disabled={sessionStarted}
              onClick={() => setSelectedTask(task.id)}
              className={`rounded-xl border p-5 text-left transition ${
                selectedTask === task.id
                  ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-100'
                  : 'border-slate-200 bg-white hover:border-blue-300 hover:shadow-sm'
              } disabled:cursor-not-allowed disabled:opacity-60`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold ${
                    selectedTask === task.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-blue-50 text-blue-600'
                  }`}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="text-xs font-medium text-slate-400">
                  {selectedTask === task.id ? 'Selected' : 'Not started'}
                </span>
              </div>

              <h3 className="mt-4 font-semibold text-slate-900">
                {task.name}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {task.description}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Selected Task */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Session Preparation
        </h2>

        <div className="mt-4 rounded-lg bg-slate-50 p-5">
          <p className="text-sm text-slate-500">
            Participant
          </p>

          <p className="mt-1 font-semibold text-slate-900">
            {participantId.trim() || 'Not selected'}
          </p>

          <p className="mt-4 text-sm text-slate-500">
            Selected Banking Task
          </p>

          <p className="mt-1 font-semibold text-slate-900">
            {selectedTaskDetails?.name || 'No task selected'}
          </p>
        </div>

        {sessionStarted && (
          <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-4">
            <p className="font-semibold text-blue-800">
              Session prepared successfully!
            </p>

            <p className="mt-1 text-sm text-blue-700">
              The {selectedTaskDetails?.name} task is selected for
              participant {participantId}.
            </p>
          </div>
        )}

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={handleStart}
            disabled={!participantId.trim() || !selectedTask || sessionStarted}
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Prepare Selected Task
          </button>

          <p className="text-xs text-slate-400">
            {!participantId.trim()
              ? 'Enter a participant ID to continue.'
              : !selectedTask
                ? 'Select a banking task to continue.'
                : 'Ready to prepare the session.'}
          </p>
        </div>
      </section>
    </div>
  )
}

export default DataCollectionPage
