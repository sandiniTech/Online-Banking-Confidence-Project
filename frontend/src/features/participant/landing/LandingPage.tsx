import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">

      {/* Navigation */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Online Banking
            </h1>
            <p className="text-sm text-slate-500">
              Confidence System
            </p>
          </div>

          <Link
            to="/admin/login"
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition"
          >
            Researcher Login
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Welcome Text */}
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-6">
              Online Banking Research System
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
              Explore a Simulated
              <span className="text-blue-600"> Online Banking </span>
              Experience
            </h2>

            <p className="text-lg text-slate-600 mt-6 leading-relaxed">
              Welcome! This system provides a simulated banking environment
              where you can complete everyday banking tasks as part of an
              online banking confidence research study.
            </p>

            <p className="text-slate-500 mt-4 leading-relaxed">
              You will be guided through the process step by step. All banking
              activities use fictional information and do not involve real
              financial transactions.
            </p>

            <div className="mt-9">
              <Link
                to="/mode-selection"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-sm"
              >
                Get Started
                <span className="ml-3 text-lg">→</span>
              </Link>
            </div>
          </div>

          {/* Information Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 md:p-10">
            <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center text-2xl mb-6">
              🏦
            </div>

            <h3 className="text-2xl font-bold text-slate-900">
              Your Research Session
            </h3>

            <p className="text-slate-500 mt-3 leading-relaxed">
              During this experience, you will interact with a fictional
              online banking application and complete a series of common
              banking activities.
            </p>

            <div className="mt-8 space-y-5">

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
                  01
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">
                    Choose a session mode
                  </h4>
                  <p className="text-sm text-slate-500 mt-1">
                    Select the mode assigned for your research session.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
                  02
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">
                    Complete banking tasks
                  </h4>
                  <p className="text-sm text-slate-500 mt-1">
                    Follow the instructions to complete six simulated tasks.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
                  03
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">
                    Complete your session
                  </h4>
                  <p className="text-sm text-slate-500 mt-1">
                    Follow the final instructions based on your selected mode.
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-8 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-sm text-slate-600">
                <strong className="text-slate-800">Please note:</strong>{' '}
                This is a research simulation. Do not enter real banking
                credentials, account details or OTPs.
              </p>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-5 text-center text-sm text-slate-500">
          Online Banking Confidence System · Research Prototype
        </div>
      </footer>

    </div>
  )
}

export default LandingPage