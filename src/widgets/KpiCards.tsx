const cards = [
  { label: 'Revenue (MTD)', value: '€163,000', trend: '+8.2%' },
  { label: 'Conversion Rate', value: '27.4%', trend: '+2.1%' },
  { label: 'Open Deals', value: '34', trend: '-3.0%' },
]

export const KpiCards = () => (
  <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    {cards.map((card) => (
      <article className="rounded-2xl border border-slate-200 bg-white p-4" key={card.label}>
        <p className="text-sm text-slate-500">{card.label}</p>
        <p className="text-2xl font-semibold text-slate-900">{card.value}</p>
        <p className="text-xs text-emerald-600">{card.trend}</p>
      </article>
    ))}
  </section>
)
