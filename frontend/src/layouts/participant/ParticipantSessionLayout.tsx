
import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { BankingSessionProvider } from '../../features/participant/session/BankingSessionProvider'

import type { SessionMode } from '../../types/models/session'

function ParticipantSessionLayout() {
  const location = useLocation()

  const session = location.state as {
    mode?: SessionMode
    participantId?: string
  } | null

  const mode = session?.mode
  const participantId = session?.participantId

  if (
    (mode !== 'training' && mode !== 'prediction') ||
    !participantId
  ) {
    return <Navigate to="/" replace />
  }

  return (
    <BankingSessionProvider
      participantId={participantId}
      mode={mode}
    >
      <Outlet />
    </BankingSessionProvider>
  )
}

export default ParticipantSessionLayout
