
const confidenceCategories = [
  {
    name: 'Low',
    description: 'Lower self-reported confidence',
    color: 'bg-red-50 text-red-700',
  },
  {
    name: 'Medium',
    description: 'Moderate self-reported confidence',
    color: 'bg-amber-50 text-amber-700',
  },
  {
    name: 'High',
    description: 'Higher self-reported confidence',
    color: 'bg-emerald-50 text-emerald-700',
  },
]

const bankingTasks = [
  'Login',
  'Balance Inquiry',
  'Add Beneficiary',
  'Fund Transfer',
  'OTP Verification',
  'Bill Payment',
]

const behaviouralMetrics = [
  'Task completion time',
  'Error count',
  'Hesitation time',
  'Help click count',
  'Misclick count',
  'Form correction count',
  'Scroll count',
  'Mouse movement distance',
  'Mouse direction changes',
  'Mouse jitter score',
]

function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Page heading */}
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
            <span>Researcher Dashboard</span>
            <span>/</span>
            <span>Analytics</span>
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Research Analytics
          </h1>

          <p className="text-slate-600 mt-2">
            Explore participant performance, confidence patterns and
            behavioural measurements across banking tasks.
          </p>
        </div>

        {/* Dataset status */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-blue-900">
                Research Dataset Overview
              </h2>

              <p className="text-sm text-blue-800 mt-2">
                Analytics will be populated automatically when participant
                records are stored in the research database.
              </p>
            </div>

            <span className="bg-white border border-blue-200 text-blue-700 text-xs font-semibold px-3 py-2 rounded-lg whitespace-nowrap">
              Awaiting Dataset
            </span>
          </div>
        </div>

        {/* Dataset summary */}
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            Dataset Summary
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {[
              'Total Participants',
              'Total Task Attempts',
              'Completed Tasks',
              'Dataset Records',
            ].map((item) => (
              <div
                key={item}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
              >
                <p className="text-sm font-medium text-slate-500">
                  {item}
                </p>

                <p className="text-3xl font-bold text-slate-300 mt-4">
                  --
                </p>

                <p className="text-xs text-slate-400 mt-2">
                  Awaiting collected data
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Confidence distribution */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Confidence Level Distribution
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Distribution of participant self-reported confidence ratings
            from Training Mode.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            {confidenceCategories.map((category) => (
              <div
                key={category.name}
                className="border border-slate-200 rounded-xl p-5"
              >
                <span
                  className={`inline-block text-sm font-semibold px-3 py-1 rounded-lg ${category.color}`}
                >
                  {category.name}
                </span>

                <p className="text-2xl font-bold text-slate-300 mt-4">
                  --
                </p>

                <p className="text-xs text-slate-500 mt-1">
                  Records
                </p>

                <p className="text-xs text-slate-400 mt-3">
                  {category.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 bg-slate-50 rounded-xl p-6 text-center">
            <p className="text-sm font-medium text-slate-600">
              Confidence distribution chart will appear here
            </p>

            <p className="text-xs text-slate-400 mt-2">
              Waiting for labelled research records.
            </p>
          </div>
        </section>

        {/* Banking task performance */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Banking Task Performance
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Compare participant performance across the six banking tasks.
          </p>

          <div className="mt-6 space-y-3">
            {bankingTasks.map((task, index) => (
              <div
                key={task}
                className="border border-slate-200 rounded-xl p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-sm font-semibold">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="text-sm font-semibold text-slate-800">
                      {task}
                    </span>
                  </div>

                  <span className="text-xs text-slate-400">
                    No data
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
                  <div>
                    <p className="text-xs text-slate-500">
                      Average completion time
                    </p>
                    <p className="text-sm font-semibold text-slate-300 mt-1">
                      --
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">
                      Average errors
                    </p>
                    <p className="text-sm font-semibold text-slate-300 mt-1">
                      --
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">
                      Completed attempts
                    </p>
                    <p className="text-sm font-semibold text-slate-300 mt-1">
                      --
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Behavioural analysis */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Behavioural Feature Analysis
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Overview of the behavioural measurements collected during
            banking task attempts.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {behaviouralMetrics.map((metric) => (
              <div
                key={metric}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4"
              >
                <p className="text-sm font-medium text-slate-700">
                  {metric}
                </p>

                <p className="text-xs text-slate-400 mt-2">
                  Awaiting research data
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Research insights */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Research Insights
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Findings and patterns identified from collected research data.
          </p>

          <div className="mt-6 border border-dashed border-slate-300 rounded-xl p-8 text-center">
            <div className="mx-auto w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 text-xl">
              ✦
            </div>

            <h3 className="font-semibold text-slate-800 mt-4">
              Research insights are not available yet
            </h3>

            <p className="text-sm text-slate-500 max-w-lg mx-auto mt-2">
              Statistical summaries, behavioural patterns and research
              findings will be displayed after data collection and analysis.
            </p>
          </div>
        </section>

        {/* Data export */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Research Data Export
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Export the prepared research dataset for further analysis.
              </p>
            </div>

            <button
              type="button"
              disabled
              className="bg-slate-200 text-slate-400 px-5 py-3 rounded-xl text-sm font-semibold cursor-not-allowed"
            >
              Export Dataset (CSV)
            </button>
          </div>

          <p className="text-xs text-slate-400 mt-4">
            CSV export will become available after database integration.
          </p>
        </section>

      </div>
    </div>
  )
}

export default AnalyticsPage
