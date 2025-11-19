import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { LandingPage } from './features/landing/LandingPage'
import { AuthPage } from './features/auth/AuthPage'
import { OnboardingPage } from './features/onboarding/OnboardingPage'
import { MainLayout } from './components/layout/MainLayout'
import { DashboardPage } from './features/dashboard/DashboardPage'
import { PortfolioPage } from './features/portfolio/PortfolioPage'
import { TargetsPage } from './features/targets/TargetsPage'
import { RecommendationsPage } from './features/recommendations/RecommendationsPage'
import { OpportunitiesPage } from './features/opportunities/OpportunitiesPage'
import { UniversitiesPage } from './features/universities/UniversitiesPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/targets" element={<TargetsPage />} />
          <Route path="/recommendations" element={<RecommendationsPage />} />
          <Route path="/opportunities" element={<OpportunitiesPage />} />
          <Route path="/universities" element={<UniversitiesPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
