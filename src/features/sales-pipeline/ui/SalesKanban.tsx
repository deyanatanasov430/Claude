import type { Deal, DealStage } from '../../../entities/deal/model'

const columns: DealStage[] = ['prospect', 'proposal', 'negotiation', 'closed']

const deals: Deal[] = [
  { id: 'd1', title: 'Metro Foods Renewal', amount: 78000, probability: 75, stage: 'negotiation', nextStep: 'Contract review' },
  { id: 'd2', title: 'Omni Pharma Upgrade', amount: 42000, probability: 55, stage: 'proposal', nextStep: 'Product demo' },
  { id: 'd3', title: 'Retail Plus Launch', amount: 120000, probability: 30, stage: 'prospect', nextStep: 'Discovery call' },
  { id: 'd4', title: 'Logix Expansion', amount: 95000, probability: 100, stage: 'closed', nextStep: 'Handover' },
]

export const SalesKanban = () => (
  <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
    <h3 className="text-base font-semibold text-slate-900">Sales Pipeline</h3>
    <div className="grid gap-3 md:grid-cols-4">
      {columns.map((column) => (
        <div className="rounded-xl bg-slate-50 p-3" key={column}>
          <h4 className="mb-3 text-sm font-semibold capitalize text-slate-700">{column}</h4>
          <div className="space-y-2">
            {deals
              .filter((deal) => deal.stage === column)
              .map((deal) => (
                <article className="rounded-lg bg-white p-3 shadow-sm" key={deal.id}>
                  <p className="font-medium text-slate-900">{deal.title}</p>
                  <p className="text-sm text-slate-600">€{deal.amount.toLocaleString()}</p>
                  <p className="text-xs text-slate-500">Probability: {deal.probability}%</p>
                  <p className="text-xs text-slate-500">Next: {deal.nextStep}</p>
                </article>
              ))}
          </div>
        </div>
      ))}
    </div>
  </section>
)
