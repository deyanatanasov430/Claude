import { useNotifications } from '../context'
import { Badge, Button } from '../../../shared/ui'

export const NotificationsPanel = () => {
  const { notifications, dismissNotification } = useNotifications()

  return (
    <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
      <header className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-900">Notifications</h3>
        <Badge>{notifications.length}</Badge>
      </header>
      <div className="space-y-2">
        {notifications.length === 0 && <p className="text-sm text-slate-500">No new notifications.</p>}
        {notifications.map((item) => (
          <article className="rounded-lg bg-slate-50 p-3" key={item.id}>
            <div className="flex items-center justify-between gap-2">
              <p className="font-medium text-slate-800">{item.title}</p>
              <Button onClick={() => dismissNotification(item.id)} variant="ghost">
                Dismiss
              </Button>
            </div>
            <p className="text-sm text-slate-500">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
