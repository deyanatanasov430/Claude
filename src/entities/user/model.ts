import type { Role } from '../../shared/types/common'

export interface User {
  id: string
  name: string
  email: string
  role: Role
}
