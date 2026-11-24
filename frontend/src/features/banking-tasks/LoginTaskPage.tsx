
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

interface LoginTaskPageProps {
  participantId: string
  onBack: () => void
  mode?: SessionMode
  onComplete?: (result: TaskResult) => void
}

function LoginTaskPage({
  participantId,
  onBack,
  mode,
  onComplete,
}: LoginTaskPageProps) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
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

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMessage('')

    if (!username.trim() || !password.trim()) {
      recordError()
      setErrorMessage('Please enter both your username and password.')
      return
    }

    if (username === 'demo.user' && password === 'Demo@123') {
      const metrics = finishTracking(true)

      setTrackedMetrics(metrics)
      setCompleted(true)
    } else {
      recordError()
      setErrorMessage('Incorrect username or password. Please try again.')
    }
  }

  const handleContinue = () => {
    if (!trackedMetrics) return

    if (mode === 'training' && !confidence) {
      return
    }

    if (mode && onComplete) {
      const result: TaskResult = {
        taskId: 'login',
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
              Login Successful!
            </h1>

            <p className="mt-2 text-sm text-slate-600">
              You have successfully completed the simulated banking login task.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Task Performance
            </h2>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Completion Time</p>
                <p className="mt-2 text-2xl font-bold text-slate-900">
                  {trackedMetrics?.taskCompletionTimeSec ?? 0}s
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Errors</p>
                <p className="mt-2 text-2xl font-bold text-slate-900">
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
                Thank you. Your task performance has been recorded for
                confidence prediction.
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
              BANKING TASK 01
            </p>

            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              Online Banking Login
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
              Please log in to the simulated online banking system
              using the demonstration credentials provided below.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg bg-white p-3">
                <p className="text-xs text-slate-500">Demo Username</p>
                <p className="mt-1 font-semibold text-slate-900">
                  demo.user
                </p>
              </div>

              <div className="rounded-lg bg-white p-3">
                <p className="text-xs text-slate-500">Demo Password</p>
                <p className="mt-1 font-semibold text-slate-900">
                  Demo@123
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="mx-auto max-w-md">
              <div className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-2xl font-bold text-white">
                  B
                </div>

                <h2 className="mt-4 text-xl font-bold text-slate-900">
                  SecureBank
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Welcome to Online Banking
                </p>
              </div>

              <form
                onSubmit={handleLogin}
                noValidate
                className="mt-8 space-y-5"
              >
                <div>
                  <label
                    htmlFor="username"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Username
                  </label>

                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username"
                    autoComplete="off"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Password
                  </label>

                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      autoComplete="off"
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-20 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-blue-600"
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>

                {errorMessage && (
                  <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Log In
                </button>
              </form>

              <p className="mt-6 text-center text-xs text-slate-400">
                This is a simulated banking environment for research purposes.
              </p>
            </div>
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
                <p className="font-semibold">Login Help</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Enter the demonstration username shown in the task instructions.</li>
                  <li>Enter the demonstration password shown above.</li>
                  <li>Use the Show option if you need to check the password you entered.</li>
                  <li>Select Log In to submit your credentials.</li>
                  <li>If your details are incorrect, check them and try again.</li>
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

export default LoginTaskPage
