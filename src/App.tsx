import { Suspense, lazy } from 'react'
import { BrowserRouter, Link, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { AuthProvider } from './auth/AuthProvider'
import { useAuth } from './auth/useAuth'
import { AppLayout } from './components/AppLayout'
import { EventProvider } from './context/EventContext'
import './App.css'
const HomePage = lazy(() => import('./pages/HomePage'))
const MarketingPage = lazy(() => import('./pages/MarketingPage'))
const EventsPage = lazy(() => import('./pages/EventsPage'))
const EventDetailPage = lazy(() => import('./pages/EventDetailPage'))
const RegistrationPage = lazy(() => import('./pages/RegistrationPage'))
const RegistrationsPage = lazy(() => import('./pages/RegistrationsPage'))
const AdminPage = lazy(() => import('./pages/AdminPage'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const SignupPage = lazy(() => import('./pages/SignupPage'))

function PageLoader() {
  return <div className="page-loader" role="status"><span className="loader-spinner" /> Loading your campus...</div>
}

function NotFoundPage() {
  return <div className="empty-state"><h2>Page not found</h2><p>We couldn’t find the page you’re looking for.</p><Link className="button button-dark" to="/">Back to overview</Link></div>
}

function RequireAuth() {
  const { user, ready } = useAuth()
  const location = useLocation()
  if (!ready) return <PageLoader />
  if (!user) {
    return <Navigate to="/login" replace state={{ returnTo: location.pathname }} />
  }
  return <Outlet />
}

function RequireAdmin() {
  const { user } = useAuth()
  return user?.role === 'admin' ? <AdminPage /> : <Navigate to="/" replace />
}

function App() {
  return (
    <AuthProvider>
      <EventProvider>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="marketing" element={<MarketingPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="signup" element={<SignupPage />} />
              <Route element={<RequireAuth />}>
                <Route element={<AppLayout />}>
                  <Route index element={<HomePage />} />
                  <Route path="events" element={<EventsPage />} />
                  <Route path="events/:eventId" element={<EventDetailPage />} />
                  <Route path="register/:eventId" element={<RegistrationPage />} />
                  <Route path="registrations" element={<RegistrationsPage />} />
                  <Route path="admin" element={<RequireAdmin />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Route>
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </EventProvider>
    </AuthProvider>
  )
}

export default App
