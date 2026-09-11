import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react'
import type { AuthUser, SignInPayload } from './model'

interface AuthContextValue {
  user: AuthUser | null
  signIn: (payload: SignInPayload) => Promise<void>
  signOut: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

const defaultUser: AuthUser = {
  id: 'u-1',
  name: 'Sales Manager',
  role: 'manager',
}

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<AuthUser | null>(defaultUser)

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      signIn: async (payload) => {
        const role = payload.email.startsWith('admin') ? 'admin' : payload.email.startsWith('rep') ? 'rep' : 'manager'
        localStorage.setItem('preventa_token', `${payload.email}:session`)
        localStorage.setItem('preventa_refresh_token', `${payload.email}:refresh`)
        setUser({ ...defaultUser, role })
      },
      signOut: () => {
        localStorage.removeItem('preventa_token')
        localStorage.removeItem('preventa_refresh_token')
        setUser(null)
      },
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
