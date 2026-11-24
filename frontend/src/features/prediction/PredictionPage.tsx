
function PredictionPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Page heading */}
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
            <span>Researcher Dashboard</span>
            <span>/</span>
            <span>Prediction</span>
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Confidence Prediction
          </h1>

          <p className="text-slate-600 mt-2">
            Review predicted participant confidence levels and
            behavioural explanations.
          </p>
        </div>

        {/* Model status */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <h2 className="font-semibold text-amber-900">
                Machine Learning Model Not Connected
              </h2>
            </div>

            <p className="text-sm text-amber-800 mt-2">
              Actual confidence predictions will be available after
              backend integration and model training.
            </p>
          </div>

          <span className="text-xs font-semibold bg-white text-amber-800 border border-amber-200 px-3 py-2 rounded-lg whitespace-nowrap">
            Awaiting Integration
          </span>
        </div>

        {/* Selection area */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Select Research Session
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Choose a participant session to review its prediction results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Participant ID
              </label>

              <select
                disabled
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm bg-slate-100 text-slate-400 cursor-not-allowed"
              >
                <option>No participant sessions available</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Session
              </label>

              <select
                disabled
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm bg-slate-100 text-slate-400 cursor-not-allowed"
              >
                <option>No sessions available</option>
              </select>
            </div>
          </div>

          <p className="text-xs text-slate-500 mt-4">
            Session selection will become available when participant
            records are connected to the backend.
          </p>
        </section>

        {/* Prediction summary */}
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            Prediction Results
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                title: 'Predicted Confidence',
                description: 'Predicted confidence category',
              },
              {
                title: 'Prediction Probability',
                description: 'Model prediction probability',
              },
              {
                title: 'Tasks Analysed',
                description: 'Number of analysed banking tasks',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
              >
                <p className="text-sm font-medium text-slate-500">
                  {item.title}
                </p>

                <p className="text-2xl font-bold text-slate-300 mt-4">
                  --
                </p>

                <p className="text-xs text-slate-400 mt-2">
                  {item.description}
                </p>

                <p className="text-xs text-amber-600 mt-4">
                  Awaiting model integration
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Confidence categories */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Confidence Categories
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            The three confidence categories used in this research.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <div className="border border-slate-200 rounded-xl p-5">
              <span className="inline-block bg-red-50 text-red-700 text-sm font-semibold px-3 py-1 rounded-lg">
                Low
              </span>

              <p className="text-sm text-slate-600 mt-3">
                Lower reported confidence in completing the banking task.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-5">
              <span className="inline-block bg-amber-50 text-amber-700 text-sm font-semibold px-3 py-1 rounded-lg">
                Medium
              </span>

              <p className="text-sm text-slate-600 mt-3">
                Moderate reported confidence in completing the banking task.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-5">
              <span className="inline-block bg-emerald-50 text-emerald-700 text-sm font-semibold px-3 py-1 rounded-lg">
                High
              </span>

              <p className="text-sm text-slate-600 mt-3">
                Higher reported confidence in completing the banking task.
              </p>
            </div>
          </div>
        </section>

        {/* Behavioural indicators */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Behavioural Indicators
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Behavioural measurements intended for the prediction model.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {[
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
            ].map((metric) => (
              <div
                key={metric}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4"
              >
                <p className="text-sm font-medium text-slate-700">
                  {metric}
                </p>

                <p className="text-xs text-slate-400 mt-2">
                  Awaiting session data
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* XAI section */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Explainable AI (XAI)
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Understand which behavioural features contribute to a
            model's confidence prediction.
          </p>

          <div className="mt-6 border border-dashed border-slate-300 rounded-xl p-8 text-center">
            <div className="mx-auto w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 text-xl">
              ✦
            </div>

            <h3 className="font-semibold text-slate-800 mt-4">
              Prediction explanations are not available yet
            </h3>

            <p className="text-sm text-slate-500 max-w-lg mx-auto mt-2">
              Feature importance and individual prediction explanations
              will be displayed here after machine learning and
              explainability integration.
            </p>
          </div>
        </section>

      </div>
    </div>
  )
}

export default PredictionPage
