import { featureFlags } from '../../../shared/config/feature-flags'
import { Button } from '../../../shared/ui'

const monthlySales = [
  { month: 'Jun', value: 120000 },
  { month: 'Jul', value: 145000 },
  { month: 'Aug', value: 163000 },
]

export const ReportsSummary = () => (
  <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
    <div className="flex items-center justify-between">
      <h3 className="text-base font-semibold text-slate-900">Reports</h3>
      {featureFlags.enableReportExport && <Button variant="secondary">Export CSV</Button>}
    </div>
    <div className="space-y-2">
      {monthlySales.map((report) => (
        <article className="flex items-center justify-between rounded-lg bg-slate-50 p-3" key={report.month}>
          <p className="font-medium text-slate-900">{report.month}</p>
          <p className="text-slate-700">€{report.value.toLocaleString()}</p>
        </article>
      ))}
    </div>
  </section>
)
