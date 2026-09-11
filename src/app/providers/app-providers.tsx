import { Toaster } from 'react-hot-toast'
import type { PropsWithChildren } from 'react'
import { NotificationsProvider } from '../../features/notifications/context'
import '../../shared/api/interceptors'
import { AuthProvider } from './auth-provider'
import { AppQueryProvider } from './query-provider'
import { ThemeProvider } from './theme-provider'

export const AppProviders = ({ children }: PropsWithChildren) => (
  <ThemeProvider>
    <AppQueryProvider>
      <AuthProvider>
        <NotificationsProvider>
          {children}
          <Toaster position="top-right" />
        </NotificationsProvider>
      </AuthProvider>
    </AppQueryProvider>
  </ThemeProvider>
)
