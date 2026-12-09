import { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { EventProvider } from './context/EventContext'
import './App.css'

const HomePage = lazy(() => import('./pages/HomePage'))
const EventsPage = lazy(() => import('./pages/EventsPage'))
const EventDetailPage = lazy(() => import('./pages/EventDetailPage'))
const RegistrationPage = lazy(() => import('./pages/RegistrationPage'))
const RegistrationsPage = lazy(() => import('./pages/RegistrationsPage'))
const AdminPage = lazy(() => import('./pages/AdminPage'))

function PageLoader() {
  return <div className="page-loader" role="status"><span className="loader-spinner" /> Loading your campus...</div>
}

function NotFoundPage() {
  return <div className="empty-state"><h2>Page not found</h2><p>We couldn’t find the page you’re looking for.</p><a className="button button-dark" href="/">Back to overview</a></div>
}

function App() {
  return (
    <EventProvider>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route element={<AppLayout />}>
              <Route index element={<HomePage />} />
              <Route path="events" element={<EventsPage />} />
              <Route path="events/:eventId" element={<EventDetailPage />} />
              <Route path="register/:eventId" element={<RegistrationPage />} />
              <Route path="registrations" element={<RegistrationsPage />} />
              <Route path="admin" element={<AdminPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </EventProvider>
  )
}

export default App
