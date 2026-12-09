export type UserRole = 'student' | 'admin'

export type AuthUser = {
  id: string
  name: string
  email: string
  role: UserRole
}

export type AuthAccount = AuthUser & {
  salt: string
  passwordHash: string
}

export type AuthContextValue = {
  user: AuthUser | null
  ready: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (name: string, email: string, password: string) => Promise<void>
  signOut: () => void
}
