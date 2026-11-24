
import { Link } from 'react-router-dom'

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

const summaryCards = [
  {
    title: 'Participants',
    value: '—',
    description: 'Awaiting collected data',
    icon: 'P',
  },
  {
    title: 'Task Attempts',
    value: '—',
    description: 'Awaiting collected data',
    icon: 'T',
  },
  {
    title: 'Completed Tasks',
    value: '—',
    description: 'Awaiting collected data',
    icon: 'C',
  },
  {
    title: 'Average Confidence',
    value: '—',
    description: 'Awaiting collected data',
    icon: 'A',
  },
]

function DashboardPage() {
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
              +
            </div>

            <h3 className="mt-3 font-semibold text-slate-800">
              Ready for Data Collection
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Collected records and research progress will appear here
              once data collection begins.
            </p>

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
