
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const API_URL = 'http://127.0.0.1:8000/api/v1/researcher/dashboard-stats'

interface DashboardStats {
  total_participants: number
  total_sessions: number
  training_sessions: number
  prediction_sessions: number
  total_task_records: number
  completed_tasks: number
  total_predictions: number
  completion_rate: number
  low_confidence_count: number
  medium_confidence_count: number
  high_confidence_count: number
  total_confidence_labels: number
}

const bankingTasks = [
  {
    name: 'Login',
    description: 'Accessing an online banking account',
    number: '01',
  },
  {
    name: 'Balance Inquiry',
    description: 'Checking the available account balance',
    number: '02',
  },
  {
    name: 'Beneficiary',
    description: 'Adding or managing beneficiaries',
    number: '03',
  },
  {
    name: 'Fund Transfer',
    description: 'Transferring money between accounts',
    number: '04',
  },
  {
    name: 'OTP Verification',
    description: 'Verifying transactions using an OTP',
    number: '05',
  },
  {
    name: 'Bill Payment',
    description: 'Making payments through online banking',
    number: '06',
  },
]

function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchDashboardStats() {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(API_URL, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(
            `Failed to load dashboard statistics (${response.status})`,
          )
        }

        const data: DashboardStats = await response.json()
        setStats(data)
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return
        }

        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load dashboard statistics.',
        )
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchDashboardStats()

    return () => {
      controller.abort()
    }
  }, [])

  const summaryCards = [
    {
      title: 'Participants',
      value: stats?.total_participants.toLocaleString() ?? '—',
      description: loading
        ? 'Loading participant data...'
        : 'Total registered participants',
      icon: 'P',
    },
    {
      title: 'Task Attempts',
      value: stats?.total_task_records.toLocaleString() ?? '—',
      description: loading
        ? 'Loading task records...'
        : 'Total recorded banking task attempts',
      icon: 'T',
    },
    {
      title: 'Completed Tasks',
      value: stats?.completed_tasks.toLocaleString() ?? '—',
      description: loading
        ? 'Loading completed tasks...'
        : `${stats?.completion_rate ?? 0}% completion rate`,
      icon: 'C',
    },
  ]

  const confidenceTotal = stats?.total_confidence_labels ?? 0

  const confidencePercentage = (count: number) =>
    confidenceTotal > 0
      ? ((count / confidenceTotal) * 100).toFixed(1)
      : '0.0'

  return (
    <div className="space-y-8">

      {/* Welcome Section */}
      <section>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-blue-600">
              OVERVIEW
            </p>

            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              Dashboard Overview
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Monitor banking task confidence and research progress.
            </p>
          </div>

          <Link
            to="/admin/data-collection"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            + New Data Collection
          </Link>
        </div>
      </section>

      {/* API Error Message */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-sm font-medium text-red-700">
            Unable to load dashboard statistics.
          </p>

          <p className="mt-1 text-sm text-red-600">
            {error}
          </p>

          <p className="mt-1 text-xs text-red-500">
            Please make sure the backend server is running.
          </p>
        </div>
      )}

      {/* Summary Cards */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Research Summary
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Key indicators from your collected research data.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {/* Existing Summary Cards */}
          {summaryCards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {card.title}
                </p>

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-600">
                  {card.icon}
                </div>
              </div>

              <h3 className="mt-4 text-3xl font-bold text-slate-900">
                {card.value}
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                {card.description}
              </p>
            </div>
          ))}

          {/* Confidence Distribution Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Confidence Distribution
              </p>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-600">
                A
              </div>
            </div>

            {loading ? (
              <h3 className="mt-4 text-3xl font-bold text-slate-900">
                Loading...
              </h3>
            ) : stats ? (
              <>
                <h3 className="mt-4 text-3xl font-bold text-slate-900">
                  {confidenceTotal.toLocaleString()}
                </h3>

                <p className="mt-1 text-xs text-slate-400">
                  Self-reported training confidence labels
                </p>

                <div className="mt-4 space-y-3">

                  {/* Low Confidence */}
                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-medium text-red-600">
                        Low
                      </span>

                      <span className="text-slate-500">
                        {stats.low_confidence_count} (
                        {confidencePercentage(
                          stats.low_confidence_count,
                        )}
                        %)
                      </span>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-red-400"
                        style={{
                          width: `${confidencePercentage(
                            stats.low_confidence_count,
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Medium Confidence */}
                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-medium text-amber-600">
                        Medium
                      </span>

                      <span className="text-slate-500">
                        {stats.medium_confidence_count} (
                        {confidencePercentage(
                          stats.medium_confidence_count,
                        )}
                        %)
                      </span>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-amber-400"
                        style={{
                          width: `${confidencePercentage(
                            stats.medium_confidence_count,
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* High Confidence */}
                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-medium text-emerald-600">
                        High
                      </span>

                      <span className="text-slate-500">
                        {stats.high_confidence_count} (
                        {confidencePercentage(
                          stats.high_confidence_count,
                        )}
                        %)
                      </span>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-emerald-400"
                        style={{
                          width: `${confidencePercentage(
                            stats.high_confidence_count,
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                </div>
              </>
            ) : (
              <h3 className="mt-4 text-3xl font-bold text-slate-900">
                —
              </h3>
            )}
          </div>
        </div>
      </section>

      {/* Banking Tasks */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Banking Task Overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Six banking tasks included in the research study.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {bankingTasks.map((task) => (
            <div
              key={task.number}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-600">
                  {task.number}
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    {task.name}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Research task
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-500">
                {task.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Dashboard Sections */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* Research Progress */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Data Collection Progress
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Research data collection status.
          </p>

          <div className="mt-6 rounded-lg bg-slate-50 p-5 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-xl text-blue-600">
              {loading ? '...' : stats ? '✓' : '+'}
            </div>

            <h3 className="mt-3 font-semibold text-slate-800">
              {loading
                ? 'Loading Research Data'
                : stats
                  ? 'Research Data Available'
                  : 'Ready for Data Collection'}
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              {loading
                ? 'Retrieving research statistics from the database.'
                : stats
                  ? `${stats.total_participants} participants and ${stats.total_task_records} task records have been collected.`
                  : 'Collected records and research progress will appear here once the backend connection is available.'}
            </p>

            {stats && !loading && (
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-white p-3">
                  <p className="text-xs text-slate-500">
                    Training Sessions
                  </p>

                  <p className="mt-1 text-lg font-bold text-slate-900">
                    {stats.training_sessions}
                  </p>
                </div>

                <div className="rounded-lg bg-white p-3">
                  <p className="text-xs text-slate-500">
                    Prediction Sessions
                  </p>

                  <p className="mt-1 text-lg font-bold text-slate-900">
                    {stats.prediction_sessions}
                  </p>
                </div>
              </div>
            )}

            <Link
              to="/admin/data-collection"
              className="mt-4 inline-flex rounded-lg border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
            >
              Go to Data Collection
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Activity
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Latest research and system activities.
          </p>

          <div className="mt-6 flex min-h-44 flex-col items-center justify-center rounded-lg bg-slate-50 p-5 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-500">
              i
            </div>

            <h3 className="mt-3 font-semibold text-slate-800">
              No activity yet
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Your recent data collection and system activities
              will be displayed here.
            </p>
          </div>
        </div>

      </section>

    </div>
  )
}

export default DashboardPage
