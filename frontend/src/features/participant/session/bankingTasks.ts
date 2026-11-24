
import type { BankingTaskId } from '../../../types/models/session'

export interface BankingTask {
  id: BankingTaskId
  number: string
  name: string
  description: string
  route: string
}

export const bankingTasks: BankingTask[] = [
  {
    id: 'login',
    number: '01',
    name: 'Login',
    description: 'Access your simulated online banking account.',
    route: '/banking/tasks/login',
  },
  {
    id: 'balance',
    number: '02',
    name: 'Balance Inquiry',
    description: 'View your fictional account balance.',
    route: '/banking/tasks/balance',
  },
  {
    id: 'beneficiary',
    number: '03',
    name: 'Add Beneficiary',
    description: 'Add a new beneficiary to your account.',
    route: '/banking/tasks/beneficiary',
  },
  {
    id: 'transfer',
    number: '04',
    name: 'Fund Transfer',
    description: 'Complete a simulated fund transfer.',
    route: '/banking/tasks/transfer',
  },
  {
    id: 'otp',
    number: '05',
    name: 'OTP Verification',
    description: 'Verify a simulated banking transaction.',
    route: '/banking/tasks/otp',
  },
  {
    id: 'bill',
    number: '06',
    name: 'Bill Payment',
    description: 'Complete a simulated bill payment.',
    route: '/banking/tasks/bill',
  },
]
