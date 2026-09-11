export type LeadStatus = 'new' | 'qualified' | 'negotiation' | 'won' | 'lost'

export interface Lead {
  id: string
  name: string
  company: string
  value: number
  status: LeadStatus
  tags: string[]
  owner: string
}
