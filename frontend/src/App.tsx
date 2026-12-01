
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useParams,
} from 'react-router-dom'

import LandingPage from './features/participant/landing/LandingPage'
import ModeSelectionPage from './features/participant/mode-selection/ModeSelectionPage'
import IntroductionPage from './features/participant/introduction/IntroductionPage'
import BankingDashboardPage from './features/participant/banking-dashboard/BankingDashboardPage'
import SessionCompletionPage from './features/participant/completion/SessionCompletionPage'

import LoginTaskPage from './features/banking-tasks/LoginTaskPage'
import BalanceCheckTaskPage from './features/banking-tasks/BalanceCheckTaskPage'
import BeneficiaryTaskPage from './features/banking-tasks/BeneficiaryTaskPage'
import FundTransferTaskPage from './features/banking-tasks/FundTransferTaskPage'
import OTPVerificationTaskPage from './features/banking-tasks/OTPVerificationTaskPage'
import BillPaymentTaskPage from './features/banking-tasks/BillPaymentTaskPage'

import LoginPage from './features/authentication/LoginPage'
import DashboardPage from './features/dashboard/DashboardPage'
import DataCollectionPage from './features/data-collection/DataCollectionPage'
import PredictionPage from './features/prediction/PredictionPage'
import AnalyticsPage from './features/analytics/AnalyticsPage'

import DashboardLayout from './layouts/dashboard/DashboardLayout'
import ParticipantSessionLayout from './layouts/participant/ParticipantSessionLayout'

import { useBankingSession } from './features/participant/session/useBankingSession'
import { bankingTasks } from './features/participant/session/bankingTasks'
import type { TaskResult } from './types/models/session'

function ParticipantTaskPage() {
  const { taskId } = useParams()
  const navigate = useNavigate()

  const { sessionId, participantId, mode, addTaskResult } = useBankingSession()

  // Preserve the complete session when returning to the dashboard
  const handleBack = () => {
    navigate('/banking', {
      state: {
        sessionId,
        participantId,
        mode,
      },
    })
  }

  // Preserve the complete session when moving between tasks
  const handleTaskComplete = async (result: TaskResult) => {
    try {
      await addTaskResult(result)
    } catch (error) {
      console.error('Failed to save task record:', error)
      alert(
        'We could not save your task data. Please try again before continuing.',
      )
      return
    }

    const currentTaskIndex = bankingTasks.findIndex(
      (task) => task.id === result.taskId
    )

    const nextTask = bankingTasks[currentTaskIndex + 1]

    if (nextTask) {
      navigate(nextTask.route, {
        state: {
          sessionId,
          participantId,
          mode,
        },
      })
    } else {
      navigate('/banking/completion', {
        state: {
          sessionId,
          participantId,
          mode,
        },
      })
    }
  }

  switch (taskId) {
    case 'login':
      return (
        <LoginTaskPage
          participantId={participantId}
          onBack={handleBack}
          mode={mode}
          onComplete={handleTaskComplete}
        />
      )

    case 'balance':
      return (
        <BalanceCheckTaskPage
          participantId={participantId}
          onBack={handleBack}
          mode={mode}
          onComplete={handleTaskComplete}
        />
      )

    case 'beneficiary':
      return (
        <BeneficiaryTaskPage
          participantId={participantId}
          onBack={handleBack}
          mode={mode}
          onComplete={handleTaskComplete}
        />
      )

    case 'transfer':
      return (
        <FundTransferTaskPage
          participantId={participantId}
          onBack={handleBack}
          mode={mode}
          onComplete={handleTaskComplete}
        />
      )

    case 'otp':
      return (
        <OTPVerificationTaskPage
          participantId={participantId}
          onBack={handleBack}
          mode={mode}
          onComplete={handleTaskComplete}
        />
      )

    case 'bill':
      return (
        <BillPaymentTaskPage
          participantId={participantId}
          onBack={handleBack}
          mode={mode}
          onComplete={handleTaskComplete}
        />
      )

    default:
      return (
        <Navigate
          to="/banking"
          state={{
            sessionId,
            participantId,
            mode,
          }}
          replace
        />
      )
  }
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Participant Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/mode-selection" element={<ModeSelectionPage />} />
        <Route path="/introduction" element={<IntroductionPage />} />

        {/* Participant Banking Session */}
        <Route
          path="/banking"
          element={<ParticipantSessionLayout />}
        >
          <Route index element={<BankingDashboardPage />} />

          <Route
            path="tasks/:taskId"
            element={<ParticipantTaskPage />}
          />

          <Route
            path="completion"
            element={<SessionCompletionPage />}
          />
        </Route>

        {/* Researcher Entry Point */}
        <Route path="/admin/login" element={<LoginPage />} />

        {/* Backward Compatibility */}
        <Route
          path="/login"
          element={<Navigate to="/admin/login" replace />}
        />

        {/* Researcher Dashboard */}
        <Route path="/admin" element={<DashboardLayout />}>
          <Route
            index
            element={<Navigate to="/admin/dashboard" replace />}
          />

          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="data-collection" element={<DataCollectionPage />} />
          <Route path="prediction" element={<PredictionPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
        </Route>

        {/* Unknown Routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
