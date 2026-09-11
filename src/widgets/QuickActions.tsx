import { Button } from '../shared/ui'
import { useNotifications } from '../features/notifications/context'

export const QuickActions = () => {
  const { pushNotification } = useNotifications()

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4">
      <h3 className="mb-3 text-base font-semibold text-slate-900">Quick Actions</h3>
      <div className="flex flex-wrap gap-2">
        <Button
          onClick={() =>
            pushNotification({
              title: 'New lead created',
              description: 'The lead is now available in your queue.',
              type: 'success',
            })
          }
        >
          New Lead
        </Button>
        <Button variant="secondary">Create Deal</Button>
        <Button variant="ghost">Schedule Meeting</Button>
      </div>
    </section>
  )
}
