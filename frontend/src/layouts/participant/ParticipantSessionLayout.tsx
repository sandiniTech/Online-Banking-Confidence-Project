
import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { BankingSessionProvider } from '../../features/participant/session/BankingSessionProvider'

import type { SessionMode } from '../../types/models/session'

function ParticipantSessionLayout() {
  const location = useLocation()

  const session = location.state as {
    sessionId?: string
    mode?: SessionMode
    participantId?: string
  } | null

  const sessionId = session?.sessionId
  const mode = session?.mode
  const participantId = session?.participantId

  if (
    !sessionId ||
    (mode !== 'training' && mode !== 'prediction') ||
    !participantId
  ) {
    return <Navigate to="/" replace />
  }

  return (
    <BankingSessionProvider
      sessionId={sessionId}
      participantId={participantId}
      mode={mode}
    >
      <Outlet />
    </BankingSessionProvider>
  )
}

export default ParticipantSessionLayout
