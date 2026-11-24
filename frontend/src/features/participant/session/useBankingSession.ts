
import { useContext } from 'react'

import {
  BankingSessionContext,
} from './BankingSessionContext'

export function useBankingSession() {
  const context = useContext(BankingSessionContext)

  if (!context) {
    throw new Error(
      'useBankingSession must be used inside BankingSessionProvider'
    )
  }

  return context
}
