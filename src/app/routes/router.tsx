import { lazy, Suspense, type ReactNode } from 'react'
import { Navigate, createBrowserRouter } from 'react-router-dom'
import { AppLayout } from './AppLayout'
import { ProtectedRoute } from './ProtectedRoute'
import { paths } from './paths'

const AuthPage = lazy(() => import('../../pages/Auth/Page'))
const DashboardPage = lazy(() => import('../../pages/Dashboard/Page'))
const LeadsPage = lazy(() => import('../../pages/Leads/Page'))
const ClientsPage = lazy(() => import('../../pages/Clients/Page'))
const SalesPage = lazy(() => import('../../pages/Sales/Page'))
const ActivitiesPage = lazy(() => import('../../pages/Activities/Page'))
const ReportsPage = lazy(() => import('../../pages/Reports/Page'))
const SettingsPage = lazy(() => import('../../pages/Settings/Page'))

const pageLoader = (node: ReactNode) => (
  <Suspense fallback={<div className="rounded-xl bg-white p-6">Loading...</div>}>{node}</Suspense>
)

export const appRouter = createBrowserRouter([
  {
    path: paths.auth,
    element: pageLoader(<AuthPage />),
  },
  {
    path: paths.dashboard,
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: pageLoader(<DashboardPage />) },
      { path: paths.leads.slice(1), element: pageLoader(<LeadsPage />) },
      { path: paths.clients.slice(1), element: pageLoader(<ClientsPage />) },
      { path: paths.sales.slice(1), element: pageLoader(<SalesPage />) },
      { path: paths.activities.slice(1), element: pageLoader(<ActivitiesPage />) },
      { path: paths.reports.slice(1), element: pageLoader(<ReportsPage />) },
      { path: paths.settings.slice(1), element: pageLoader(<SettingsPage />) },
    ],
  },
  {
    path: '*',
    element: <Navigate to={paths.dashboard} />,
  },
])
