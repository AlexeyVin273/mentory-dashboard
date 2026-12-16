import { StrictMode } from 'react'
import DashboardPage from '@/pages/dashboard'

export default function App() {
  return (
    <StrictMode>
      <main className="page-container">
        <DashboardPage />
      </main>
    </StrictMode>
  )
}
