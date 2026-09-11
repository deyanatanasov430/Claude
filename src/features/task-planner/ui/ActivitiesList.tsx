const activities = [
  { id: 'a1', type: 'Call', title: 'Follow up with Acme Retail', dueAt: 'Today 15:00' },
  { id: 'a2', type: 'Meeting', title: 'Demo for Nova Stores', dueAt: 'Tomorrow 10:30' },
  { id: 'a3', type: 'Task', title: 'Send Q3 offer pack', dueAt: 'Friday 12:00' },
]

export const ActivitiesList = () => (
  <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
    <h3 className="text-base font-semibold text-slate-900">Activities</h3>
    <div className="space-y-2">
      {activities.map((activity) => (
        <article className="rounded-lg bg-slate-50 p-3" key={activity.id}>
          <p className="text-xs uppercase tracking-wide text-slate-500">{activity.type}</p>
          <p className="font-medium text-slate-900">{activity.title}</p>
          <p className="text-xs text-slate-500">Due: {activity.dueAt}</p>
        </article>
      ))}
    </div>
  </section>
)
