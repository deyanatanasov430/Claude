import { Button } from '../../../shared/ui'

export const CreateDealFromLead = () => (
  <section className="rounded-2xl border border-dashed border-indigo-200 bg-indigo-50 p-4">
    <h3 className="text-base font-semibold text-slate-900">Create Deal from Lead</h3>
    <p className="mt-1 text-sm text-slate-600">Convert qualified leads into active deals in one flow.</p>
    <Button className="mt-3" variant="secondary">
      Start Conversion
    </Button>
  </section>
)
