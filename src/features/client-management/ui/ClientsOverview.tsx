import type { Client } from '../../../entities/client/model'

const clients: Client[] = [
  { id: 'c1', name: 'Acme Retail', segment: 'Enterprise', lifetimeValue: 550000, lastContactAt: '2026-09-10' },
  { id: 'c2', name: 'Nova Stores', segment: 'SMB', lifetimeValue: 98000, lastContactAt: '2026-09-09' },
  { id: 'c3', name: 'Peak Trade', segment: 'Mid-market', lifetimeValue: 220000, lastContactAt: '2026-09-08' },
]

export const ClientsOverview = () => (
  <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
    <h3 className="text-base font-semibold text-slate-900">Clients</h3>
    <div className="space-y-2">
      {clients.map((client) => (
        <article className="rounded-lg bg-slate-50 p-3" key={client.id}>
          <div className="flex items-center justify-between gap-2">
            <p className="font-medium text-slate-900">{client.name}</p>
            <span className="text-xs text-slate-500">{client.segment}</span>
          </div>
          <p className="text-sm text-slate-600">LTV: €{client.lifetimeValue.toLocaleString()}</p>
          <p className="text-xs text-slate-500">Last contact: {client.lastContactAt}</p>
        </article>
      ))}
    </div>
  </section>
)
