export type DealStage = 'prospect' | 'proposal' | 'negotiation' | 'closed'

export interface Deal {
  id: string
  title: string
  amount: number
  probability: number
  stage: DealStage
  nextStep: string
}
