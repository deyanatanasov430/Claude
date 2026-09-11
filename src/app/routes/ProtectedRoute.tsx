import type { PropsWithChildren } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../providers/auth-provider'

export const ProtectedRoute = ({ children }: PropsWithChildren) => {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate replace state={{ from: location }} to="/auth" />
  }

  return children
}
