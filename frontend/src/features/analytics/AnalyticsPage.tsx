
import { useEffect, useState } from 'react'
import {
  getResearchAnalytics,
  type ResearchAnalytics,
} from '../../services/api/analytics'
import { exportResearchDataset } from '../../services/api/researchExport'

const confidenceCategories = [
  {
    name: 'Low',
    key: 'low' as const,
    description: 'Lower self-reported confidence',
    color: 'bg-red-50 text-red-700',
    barColor: 'bg-red-500',
  },
  {
    name: 'Medium',
    key: 'medium' as const,
    description: 'Moderate self-reported confidence',
    color: 'bg-amber-50 text-amber-700',
    barColor: 'bg-amber-500',
  },
  {
    name: 'High',
    key: 'high' as const,
    description: 'Higher self-reported confidence',
    color: 'bg-emerald-50 text-emerald-700',
    barColor: 'bg-emerald-500',
  },
]

const behaviouralMetrics = [
  {
    label: 'Task completion time',
    key: 'task_completion_time_sec' as const,
    unit: 'seconds',
  },
  {
    label: 'Error count',
    key: 'error_count' as const,
    unit: 'errors',
  },
  {
    label: 'Hesitation time',
    key: 'hesitation_time_sec' as const,
    unit: 'seconds',
  },
  {
    label: 'Help click count',
    key: 'help_click_count' as const,
    unit: 'clicks',
  },
  {
    label: 'Misclick count',
    key: 'misclick_count' as const,
    unit: 'misclicks',
  },
  {
    label: 'Form correction count',
    key: 'form_correction_count' as const,
    unit: 'corrections',
  },
  {
    label: 'Scroll count',
    key: 'scroll_count' as const,
    unit: 'scrolls',
  },
  {
    label: 'Mouse movement distance',
    key: 'mouse_movement_distance' as const,
    unit: 'pixels',
  },
  {
    label: 'Mouse direction changes',
    key: 'mouse_direction_changes' as const,
    unit: 'changes',
  },
  {
    label: 'Mouse jitter score',
    key: 'mouse_jitter_score' as const,
    unit: 'score',
  },
]

function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<ResearchAnalytics | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // CSV export state
  const [exporting, setExporting] = useState(false)
  const [exportError, setExportError] = useState<string | null>(null)

  useEffect(() => {
    async function loadAnalytics() {
      try {
        setLoading(true)
        setError(null)

        const data = await getResearchAnalytics()
        setAnalytics(data)
      } catch (err) {
        console.error('Failed to load research analytics:', err)
        setError('Unable to load research analytics. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    loadAnalytics()
  }, [])

  const summaryCards = [
    {
      label: 'Total Participants',
      value: analytics?.dataset_summary.total_participants,
    },
    {
      label: 'Total Task Attempts',
      value: analytics?.dataset_summary.total_task_attempts,
    },
    {
      label: 'Completed Tasks',
      value: analytics?.dataset_summary.completed_tasks,
    },
    {
      label: 'Dataset Records',
      value: analytics?.dataset_summary.dataset_records,
    },
  ]

  const confidenceTotal = analytics
    ? analytics.confidence_distribution.low +
      analytics.confidence_distribution.medium +
      analytics.confidence_distribution.high
    : 0

  const maxConfidence = analytics
    ? Math.max(
        analytics.confidence_distribution.low,
        analytics.confidence_distribution.medium,
        analytics.confidence_distribution.high,
        1,
      )
    : 1

  // Safely calculate insights only when task data exists
  const highestErrorTask = analytics?.task_performance.length
    ? analytics.task_performance.reduce((highest, task) =>
        task.average_errors > highest.average_errors ? task : highest,
      )
    : undefined

  const slowestTask = analytics?.task_performance.length
    ? analytics.task_performance.reduce((slowest, task) =>
        task.average_completion_time > slowest.average_completion_time
          ? task
          : slowest,
      )
    : undefined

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
                Analytics are automatically retrieved from the research database.
              </p>
            </div>

            <span className="bg-white border border-blue-200 text-blue-700 text-xs font-semibold px-3 py-2 rounded-lg whitespace-nowrap">
              {loading
                ? 'Loading Dataset...'
                : error
                  ? 'Data Load Failed'
                  : 'Live Database Data'}
            </span>
          </div>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
            <div className="animate-pulse">
              <p className="text-slate-600 font-medium">
                Loading research analytics...
              </p>
              <p className="text-sm text-slate-400 mt-2">
                Retrieving data from the research database.
              </p>
            </div>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
            <h2 className="font-semibold text-red-800">
              Analytics could not be loaded
            </h2>

            <p className="text-sm text-red-700 mt-2">
              {error}
            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-semibold"
            >
              Retry
            </button>
          </div>
        )}

        {/* Analytics content */}
        {!loading && !error && analytics && (
          <>
            {/* Dataset summary */}
            <section>
              <h2 className="text-lg font-bold text-slate-900 mb-4">
                Dataset Summary
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {summaryCards.map((item) => (
                  <div
                    key={item.label}
                    className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
                  >
                    <p className="text-sm font-medium text-slate-500">
                      {item.label}
                    </p>

                    <p className="text-3xl font-bold text-slate-900 mt-4">
                      {item.value?.toLocaleString() ?? 0}
                    </p>

                    <p className="text-xs text-slate-400 mt-2">
                      Retrieved from research database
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
                {confidenceCategories.map((category) => {
                  const count =
                    analytics.confidence_distribution[category.key]

                  return (
                    <div
                      key={category.name}
                      className="border border-slate-200 rounded-xl p-5"
                    >
                      <span
                        className={`inline-block text-sm font-semibold px-3 py-1 rounded-lg ${category.color}`}
                      >
                        {category.name}
                      </span>

                      <p className="text-2xl font-bold text-slate-900 mt-4">
                        {count.toLocaleString()}
                      </p>

                      <p className="text-xs text-slate-500 mt-1">
                        Records
                      </p>

                      <p className="text-xs text-slate-400 mt-3">
                        {category.description}
                      </p>
                    </div>
                  )
                })}
              </div>

              {/* Confidence chart */}
              <div className="mt-6 bg-slate-50 rounded-xl p-6">
                <h3 className="text-sm font-semibold text-slate-700 mb-5">
                  Confidence Distribution Chart
                </h3>

                {confidenceTotal === 0 ? (
                  <p className="text-sm text-slate-500 text-center">
                    No confidence labels are available yet.
                  </p>
                ) : (
                  <div className="space-y-5">
                    {confidenceCategories.map((category) => {
                      const count =
                        analytics.confidence_distribution[category.key]

                      const percentage =
                        confidenceTotal > 0
                          ? (count / confidenceTotal) * 100
                          : 0

                      const barWidth =
                        (count / maxConfidence) * 100

                      return (
                        <div key={category.name}>
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span className="font-medium text-slate-700">
                              {category.name}
                            </span>

                            <span className="text-slate-500">
                              {count} ({percentage.toFixed(1)}%)
                            </span>
                          </div>

                          <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                            <div
                              className={`h-3 rounded-full ${category.barColor}`}
                              style={{ width: `${barWidth}%` }}
                            />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}

                <p className="text-xs text-slate-400 mt-5 text-center">
                  Total labelled Training Mode records: {confidenceTotal}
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
                {analytics.task_performance.map((task) => (
                  <div
                    key={task.task_code}
                    className="border border-slate-200 rounded-xl p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-sm font-semibold">
                          {String(task.display_order).padStart(2, '0')}
                        </span>

                        <span className="text-sm font-semibold text-slate-800">
                          {task.task_name}
                        </span>
                      </div>

                      <span className="text-xs text-emerald-600 font-medium">
                        {task.total_attempts} attempts
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
                      <div>
                        <p className="text-xs text-slate-500">
                          Average completion time
                        </p>
                        <p className="text-sm font-semibold text-slate-900 mt-1">
                          {task.average_completion_time.toFixed(2)} sec
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-500">
                          Average errors
                        </p>
                        <p className="text-sm font-semibold text-slate-900 mt-1">
                          {task.average_errors.toFixed(2)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-500">
                          Completed attempts
                        </p>
                        <p className="text-sm font-semibold text-slate-900 mt-1">
                          {task.completed_attempts} / {task.total_attempts}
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
                Average behavioural measurements across stored banking task attempts.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                {behaviouralMetrics.map((metric) => (
                  <div
                    key={metric.key}
                    className="bg-slate-50 border border-slate-200 rounded-xl p-4"
                  >
                    <p className="text-sm font-medium text-slate-700">
                      {metric.label}
                    </p>

                    <p className="text-xl font-bold text-slate-900 mt-3">
                      {analytics.behavioural_averages[metric.key].toLocaleString(
                        undefined,
                        {
                          maximumFractionDigits: 2,
                        },
                      )}
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      Average · {metric.unit}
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
                Basic observations from the collected research data.
              </p>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {highestErrorTask && (
                  <div className="border border-slate-200 rounded-xl p-5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Highest average errors
                    </p>

                    <h3 className="font-semibold text-slate-800 mt-2">
                      {highestErrorTask.task_name}
                    </h3>

                    <p className="text-2xl font-bold text-slate-900 mt-2">
                      {highestErrorTask.average_errors.toFixed(2)}
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                      Average errors per attempt
                    </p>
                  </div>
                )}

                {slowestTask && (
                  <div className="border border-slate-200 rounded-xl p-5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Longest average completion time
                    </p>

                    <h3 className="font-semibold text-slate-800 mt-2">
                      {slowestTask.task_name}
                    </h3>

                    <p className="text-2xl font-bold text-slate-900 mt-2">
                      {slowestTask.average_completion_time.toFixed(2)} sec
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                      Average time per attempt
                    </p>
                  </div>
                )}
              </div>

              <p className="text-xs text-slate-400 mt-4">
                These are descriptive observations only and do not represent
                statistical significance or causal conclusions.
              </p>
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
                  disabled={exporting}
                  onClick={async () => {
                    try {
                      setExporting(true)
                      setExportError(null)
                      await exportResearchDataset()
                    } catch (err) {
                      console.error('Failed to export research dataset:', err)
                      setExportError(
                        'Failed to download dataset. Please try again.',
                      )
                    } finally {
                      setExporting(false)
                    }
                  }}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-colors"
                >
                  {exporting
                    ? 'Preparing Download...'
                    : 'Export Dataset (CSV)'}
                </button>
              </div>

              <p className="text-xs text-slate-400 mt-4">
                Download the research dataset for analysis in Excel or other statistical tools.
              </p>

              {exportError && (
                <p className="text-sm text-red-600 mt-3">
                  {exportError}
                </p>
              )}
            </section>
          </>
        )}

      </div>
    </div>
  )
}

export default AnalyticsPage
