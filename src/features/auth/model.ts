import type { Role } from '../../shared/types/common'

export interface AuthUser {
  id: string
  name: string
  role: Role
}

export interface SignInPayload {
  email: string
  password: string
}
