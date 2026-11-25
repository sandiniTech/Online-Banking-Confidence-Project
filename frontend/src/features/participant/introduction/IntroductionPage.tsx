
import { useState } from 'react'
import { Link, useLocation, useNavigate, Navigate } from 'react-router-dom'
import { createSession } from '../../../services/api/session'

type SessionMode = 'training' | 'prediction'

function IntroductionPage() {
  const location = useLocation()
  const navigate = useNavigate()

  const mode = (location.state as { mode?: SessionMode } | null)?.mode

  const [participantId, setParticipantId] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  if (mode !== 'training' && mode !== 'prediction') {
    return <Navigate to="/mode-selection" replace />
  }

  const handleContinue = async () => {
    const trimmedId = participantId.trim()

    if (!trimmedId || isLoading) return

    setIsLoading(true)
    setErrorMessage('')

    try {
      const session = await createSession({
        participant_id: trimmedId,
        mode,
      })

      navigate('/banking', {
        state: {
          sessionId: session.id,
          mode,
          participantId: trimmedId,
        },
      })
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Unable to create your session. Please try again.',
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">

      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 py-5">
          <h1 className="text-xl font-bold text-slate-900">
            Online Banking
          </h1>
          <p className="text-sm text-slate-500">Confidence System</p>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-3xl">

          <div className="text-center mb-8">
            <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
              Participant Introduction
            </span>

            <h2 className="text-3xl font-bold text-slate-900">
              Before We Begin
            </h2>

            <p className="text-slate-500 mt-3">
              Please read the following information before starting your session.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-7 md:p-9">

            <div className="mb-7">
              <h3 className="text-lg font-bold text-slate-900">
                Your Selected Session
              </h3>

              <div className="mt-3 p-4 rounded-xl bg-blue-50 border border-blue-100">
                <p className="font-semibold text-blue-800">
                  {mode === 'training' ? 'Training Mode' : 'Prediction Mode'}
                </p>

                <p className="text-sm text-blue-700 mt-1">
                  {mode === 'training'
                    ? 'You will provide a confidence rating after completing each banking task.'
                    : 'You will not be asked to provide confidence ratings during this session.'}
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <h3 className="font-semibold text-slate-900">
                  1. Complete the banking tasks
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  You will be guided through six simulated banking activities.
                  Please follow the instructions displayed on each screen.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">
                  2. Use fictional information only
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  This is a simulated banking environment. Never enter real
                  passwords, account details, financial information or OTPs.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">
                  3. Complete tasks independently
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  Try to complete each activity according to its instructions.
                  You may use the available guidance if you need help.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">
                  4. Your research session
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  Your interactions will be used for the online banking
                  confidence research project according to its approved
                  participant information and consent procedures.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-7 border-t border-slate-200">
              <label
                htmlFor="participantId"
                className="block text-sm font-semibold text-slate-800 mb-2"
              >
                Participant ID
              </label>

              <input
                id="participantId"
                type="text"
                value={participantId}
                onChange={(event) => {
                  setParticipantId(event.target.value)
                  setErrorMessage('')
                }}
                placeholder="Enter your assigned participant ID"
                disabled={isLoading}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-slate-100"
              />

              <p className="text-xs text-slate-500 mt-2">
                Use the anonymous ID assigned to you by the researcher.
                Do not enter your name or other personal information.
              </p>

              {errorMessage && (
                <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
                  {errorMessage}
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row justify-between gap-4">
              <Link
                to="/mode-selection"
                className="text-sm font-medium text-slate-500 hover:text-slate-800 py-3"
                onClick={(event) => {
                  event.preventDefault()

                  if (!isLoading) {
                    navigate('/mode-selection')
                  }
                }}
              >
                ← Change Session Mode
              </Link>

              <button
                type="button"
                onClick={handleContinue}
                disabled={!participantId.trim() || isLoading}
                className="px-7 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition"
              >
                {isLoading
                  ? 'Creating Session...'
                  : 'Continue to Banking →'}
              </button>
            </div>

          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-5 text-center text-sm text-slate-500">
        Online Banking Confidence System · Research Prototype
      </footer>

    </div>
  )
}

export default IntroductionPage
