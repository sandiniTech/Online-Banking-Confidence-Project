
interface LiveTrackingIndicatorProps {
  elapsedSeconds: number
  jitterScore: number
  active?: boolean
}

function LiveTrackingIndicator({
  elapsedSeconds,
  jitterScore,
  active = true,
}: LiveTrackingIndicatorProps) {
  const minutes = Math.floor(elapsedSeconds / 60)
  const seconds = elapsedSeconds % 60

  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(
    seconds
  ).padStart(2, '0')}`

  return (
    <div className="fixed right-5 top-5 z-50 flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-4 py-2 shadow-sm backdrop-blur-sm">
      <span className="relative flex h-2.5 w-2.5">
        {active && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        )}
        <span
          className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
            active ? 'bg-emerald-500' : 'bg-slate-400'
          }`}
        />
      </span>

      <span className="text-sm font-medium text-slate-600">
        {active ? 'Tracking' : 'Tracking paused'}
      </span>

      <span className="font-mono text-xs font-semibold text-slate-800">
        {formattedTime}
      </span>

      <span className="text-slate-300">|</span>

      <span className="text-xs text-slate-500">
        Jitter {jitterScore.toFixed(3)}
      </span>
    </div>
  )
}

export default LiveTrackingIndicator
