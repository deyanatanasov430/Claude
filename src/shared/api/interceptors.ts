import type { AxiosError, InternalAxiosRequestConfig } from 'axios'
import { apiClient } from './client'

const getToken = () => localStorage.getItem('preventa_token')

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getToken()

  if (token) {
    config.headers.set('Authorization', token)
  }

  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    if (error.response?.status === 401) {
      const refreshToken = localStorage.getItem('preventa_refresh_token')

      if (refreshToken) {
        localStorage.setItem('preventa_token', `${refreshToken}:renewed`)
      } else {
        localStorage.removeItem('preventa_token')
      }
    }

    return Promise.reject(error)
  },
)
