export interface AppNotification {
  id: string
  title: string
  description: string
  type: 'info' | 'success' | 'warning'
}
