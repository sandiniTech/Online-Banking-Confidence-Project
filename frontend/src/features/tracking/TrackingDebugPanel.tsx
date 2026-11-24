
import type { TaskBehaviourMetrics } from '../../types/models/session'

interface TrackingDebugPanelProps {
  metrics: TaskBehaviourMetrics | null
}

function TrackingDebugPanel({ metrics }: TrackingDebugPanelProps) {
  if (!metrics) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4">
        <p className="text-sm font-medium text-slate-700">
          Behaviour Tracking Debug Panel
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Complete a task to inspect its recorded measurements.
        </p>
      </div>
    )
  }

  const measurements = [
    ['Completion Time', `${metrics.taskCompletionTimeSec} sec`],
    ['Errors', metrics.errorCount],
    ['Hesitation Time', `${metrics.hesitationTimeSec} sec`],
    ['Help Clicks', metrics.helpClickCount],
    ['Misclicks', metrics.misclickCount],
    ['Form Corrections', metrics.formCorrectionCount],
    ['Scroll Events', metrics.scrollCount],
    ['Mouse Distance', metrics.mouseMovementDistance],
    ['Direction Changes', metrics.mouseDirectionChanges],
    ['Mouse Jitter Score', metrics.mouseJitterScore],
    ['Task Completed', metrics.taskCompleted ? 'Yes' : 'No'],
  ] as const

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <h2 className="font-semibold text-slate-900">
        Behaviour Tracking Debug Panel
      </h2>

      <p className="mt-1 text-xs text-slate-500">
        Development measurements for testing only.
      </p>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {measurements.map(([label, value]) => (
          <div
            key={label}
            className="rounded-lg bg-slate-50 p-3"
          >
            <p className="text-xs text-slate-500">{label}</p>
            <p className="mt-1 font-semibold text-slate-900">
              {value}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TrackingDebugPanel
