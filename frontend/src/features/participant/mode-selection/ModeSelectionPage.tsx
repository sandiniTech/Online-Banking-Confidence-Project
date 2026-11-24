
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

type SessionMode = 'training' | 'prediction'

function ModeSelectionPage() {
  const [selectedMode, setSelectedMode] = useState<SessionMode | null>(null)
  const navigate = useNavigate()

  const handleContinue = () => {
    if (!selectedMode) return

    navigate('/introduction', {
      state: { mode: selectedMode },
    })
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">

      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 py-5">
          <h1 className="text-xl font-bold text-slate-900">
            Online Banking
          </h1>
          <p className="text-sm text-slate-500">
            Confidence System
          </p>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-4xl">

          {/* Heading */}
          <div className="text-center mb-10">
            <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
              Research Session
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Choose Your Session Mode
            </h2>

            <p className="text-slate-500 mt-4 max-w-2xl mx-auto leading-relaxed">
              Select the mode assigned for your research session.
              Please read the descriptions before continuing.
            </p>
          </div>

          {/* Mode Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Training Mode */}
            <button
              type="button"
              onClick={() => setSelectedMode('training')}
              aria-pressed={selectedMode === 'training'}
              className={`text-left bg-white rounded-2xl border-2 p-7 transition-all ${
                selectedMode === 'training'
                  ? 'border-blue-600 ring-4 ring-blue-100 shadow-md'
                  : 'border-slate-200 hover:border-blue-300 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center text-2xl">
                  📘
                </div>

                {selectedMode === 'training' && (
                  <span className="text-sm font-semibold text-blue-600">
                    Selected ✓
                  </span>
                )}
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                Training Mode
              </h3>

              <p className="text-slate-500 mt-3 leading-relaxed">
                Complete the simulated banking tasks and provide a
                self-reported confidence rating after each task.
              </p>

              <div className="mt-6 pt-5 border-t border-slate-100">
                <p className="text-sm font-semibold text-slate-700 mb-3">
                  What to expect
                </p>

                <ul className="space-y-2 text-sm text-slate-600">
                  <li>✓ Complete six banking tasks</li>
                  <li>✓ Rate your confidence after each task</li>
                  <li>✓ Contribute labelled research data</li>
                </ul>
              </div>
            </button>

            {/* Prediction Mode */}
            <button
              type="button"
              onClick={() => setSelectedMode('prediction')}
              aria-pressed={selectedMode === 'prediction'}
              className={`text-left bg-white rounded-2xl border-2 p-7 transition-all ${
                selectedMode === 'prediction'
                  ? 'border-teal-600 ring-4 ring-teal-100 shadow-md'
                  : 'border-slate-200 hover:border-teal-300 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-xl bg-teal-100 flex items-center justify-center text-2xl">
                  🧠
                </div>

                {selectedMode === 'prediction' && (
                  <span className="text-sm font-semibold text-teal-600">
                    Selected ✓
                  </span>
                )}
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                Prediction Mode
              </h3>

              <p className="text-slate-500 mt-3 leading-relaxed">
                Complete the simulated banking tasks without providing
                a confidence rating. The trained model will estimate
                your confidence level when available.
              </p>

              <div className="mt-6 pt-5 border-t border-slate-100">
                <p className="text-sm font-semibold text-slate-700 mb-3">
                  What to expect
                </p>

                <ul className="space-y-2 text-sm text-slate-600">
                  <li>✓ Complete six banking tasks</li>
                  <li>✓ No self-reported confidence rating</li>
                  <li>✓ Receive a model prediction when available</li>
                </ul>
              </div>
            </button>

          </div>

          {/* Continue */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">

            <Link
              to="/"
              className="text-sm font-medium text-slate-500 hover:text-slate-800"
            >
              ← Back to Welcome
            </Link>

            <button
              type="button"
              onClick={handleContinue}
              disabled={!selectedMode}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition shadow-sm"
            >
              Continue →
            </button>

          </div>

          {!selectedMode && (
            <p className="text-center text-sm text-slate-400 mt-4">
              Please select a session mode to continue.
            </p>
          )}

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-5 text-center text-sm text-slate-500">
        Online Banking Confidence System · Research Prototype
      </footer>

    </div>
  )
}

export default ModeSelectionPage
