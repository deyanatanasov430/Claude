import { useMemo, useRef, useState } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'
import type { Lead } from '../../../entities/lead/model'
import { Badge, Input } from '../../../shared/ui'
import { useDebounce } from '../../../shared/hooks/useDebounce'

const sampleLeads: Lead[] = Array.from({ length: 120 }, (_, index) => ({
  id: `lead-${index + 1}`,
  name: `Lead ${index + 1}`,
  company: `Company ${index + 1}`,
  value: 1000 + index * 50,
  status: ['new', 'qualified', 'negotiation', 'won', 'lost'][index % 5] as Lead['status'],
  tags: index % 2 === 0 ? ['priority'] : ['inbound'],
  owner: index % 3 === 0 ? 'Maria' : 'Ivan',
}))

const statusTone: Record<Lead['status'], 'neutral' | 'success' | 'warning' | 'danger'> = {
  new: 'neutral',
  qualified: 'warning',
  negotiation: 'warning',
  won: 'success',
  lost: 'danger',
}

export const LeadsTable = () => {
  const parentRef = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query)

  const filtered = useMemo(
    () =>
      sampleLeads.filter(
        (lead) =>
          lead.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
          lead.company.toLowerCase().includes(debouncedQuery.toLowerCase()),
      ),
    [debouncedQuery],
  )

  const rowVirtualizer = useVirtualizer({
    count: filtered.length,
    estimateSize: () => 52,
    getScrollElement: () => parentRef.current,
    overscan: 8,
  })

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-base font-semibold text-slate-900">Leads</h3>
        <Input
          className="sm:w-64"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search lead or company"
          value={query}
        />
      </header>

      <div className="grid grid-cols-[1.1fr_1fr_0.8fr_0.7fr] gap-2 border-b border-slate-200 pb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        <span>Name</span>
        <span>Company</span>
        <span>Status</span>
        <span>Value</span>
      </div>

      <div className="h-80 overflow-auto" ref={parentRef}>
        <div className="relative" style={{ height: `${rowVirtualizer.getTotalSize()}px` }}>
          {rowVirtualizer.getVirtualItems().map((virtualRow) => {
            const lead = filtered[virtualRow.index]

            return (
              <article
                className="absolute left-0 top-0 grid w-full grid-cols-[1.1fr_1fr_0.8fr_0.7fr] gap-2 border-b border-slate-100 py-3 text-sm"
                key={lead.id}
                style={{ transform: `translateY(${virtualRow.start}px)` }}
              >
                <p className="font-medium text-slate-900">{lead.name}</p>
                <p className="text-slate-600">{lead.company}</p>
                <Badge tone={statusTone[lead.status]}>{lead.status}</Badge>
                <p className="text-slate-700">€{lead.value.toLocaleString()}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
