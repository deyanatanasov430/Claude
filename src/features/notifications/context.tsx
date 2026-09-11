import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react'
import toast from 'react-hot-toast'
import type { AppNotification } from './model'

interface NotificationContextValue {
  notifications: AppNotification[]
  pushNotification: (notification: Omit<AppNotification, 'id'>) => void
  dismissNotification: (id: string) => void
}

const NotificationContext = createContext<NotificationContextValue | null>(null)
const toastByType = {
  info: toast,
  success: toast.success,
  warning: toast.error,
} as const

export const NotificationsProvider = ({ children }: PropsWithChildren) => {
  const [notifications, setNotifications] = useState<AppNotification[]>([])

  const value = useMemo<NotificationContextValue>(
    () => ({
      notifications,
      pushNotification: ({ title, description, type }) => {
        const id = crypto.randomUUID()
        const notification = { id, title, description, type }

        setNotifications((current) => [notification, ...current])
        toastByType[type](title)
      },
      dismissNotification: (id) => {
        setNotifications((current) => current.filter((item) => item.id !== id))
      },
    }),
    [notifications],
  )

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
}

export const useNotifications = () => {
  const context = useContext(NotificationContext)

  if (!context) {
    throw new Error('useNotifications must be used inside NotificationsProvider')
  }

  return context
}
