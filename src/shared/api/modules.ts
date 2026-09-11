import type { Client } from '../../entities/client/model'
import type { Deal } from '../../entities/deal/model'
import type { Lead } from '../../entities/lead/model'
import { apiClient } from './client'

export const dashboardApi = {
  getKpis: async () => {
    const { data } = await apiClient.get<{ revenue: number; conversion: number; openDeals: number }>('/dashboard/kpis')
    return data
  },
}

export const leadsApi = {
  list: async () => {
    const { data } = await apiClient.get<Lead[]>('/leads')
    return data
  },
}

export const clientsApi = {
  list: async () => {
    const { data } = await apiClient.get<Client[]>('/clients')
    return data
  },
}

export const salesApi = {
  listDeals: async () => {
    const { data } = await apiClient.get<Deal[]>('/deals')
    return data
  },
}
