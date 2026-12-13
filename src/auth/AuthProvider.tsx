import { useEffect, useState, type ReactNode } from 'react'
import { AuthContext } from './AuthContext'
import type { AuthAccount, AuthUser } from './authTypes'

const ACCOUNTS_KEY = 'campusly-accounts'
const SESSION_KEY = 'campusly-session'
const ADMIN_EMAIL = 'admin@campusevent.edu'
const ADMIN_PASSWORD = 'CampusAdmin123!'

function readAccounts(): AuthAccount[] {
  try {
    const stored = window.localStorage.getItem(ACCOUNTS_KEY)
    if (!stored) return []
    const accounts: unknown = JSON.parse(stored)
    return Array.isArray(accounts) ? (accounts as AuthAccount[]) : []
  } catch (error) {
    console.error('Unable to read accounts from local storage.', error)
    return []
  }
}

function readSession(): AuthUser | null {
  try {
    const stored = window.localStorage.getItem(SESSION_KEY)
    if (!stored) return null
    const user: unknown = JSON.parse(stored)
    if (
      typeof user === 'object' &&
      user !== null &&
      'id' in user &&
      'name' in user &&
      'email' in user &&
      'role' in user &&
      (user.role === 'student' || user.role === 'admin')
    ) {
      return user as AuthUser
    }
    return null
  } catch (error) {
    console.error('Unable to read the current session from local storage.', error)
    return null
  }
}

function createSalt() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('')
}

function saltBytes(salt: string) {
  return new Uint8Array(salt.match(/.{2}/g)?.map((byte) => parseInt(byte, 16)) ?? [])
}

async function hashPassword(password: string, salt: string) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  )
  const hash = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: saltBytes(salt),
      iterations: 120_000,
      hash: 'SHA-256',
    },
    key,
    256,
  )
  return Array.from(new Uint8Array(hash), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('')
}

function toUser(account: AuthAccount): AuthUser {
  return {
    id: account.id,
    name: account.name,
    email: account.email,
    role: account.role,
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<AuthAccount[]>(readAccounts)
  const [user, setUser] = useState<AuthUser | null>(readSession)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let active = true
    async function seedAdmin() {
      try {
        const existingAccounts = readAccounts()
        if (!existingAccounts.some((account) => account.email === ADMIN_EMAIL)) {
          const salt = createSalt()
          const admin: AuthAccount = {
            id: crypto.randomUUID(),
            name: 'Campus Administrator',
            email: ADMIN_EMAIL,
            role: 'admin',
            salt,
            passwordHash: await hashPassword(ADMIN_PASSWORD, salt),
          }
          if (!active) return
          setAccounts((current) =>
            current.some((account) => account.email === ADMIN_EMAIL)
              ? current
              : [...current, admin],
          )
        }
      } catch (error) {
        console.error('Unable to initialize the demo administrator account.', error)
      } finally {
        if (active) setReady(true)
      }
    }

    void seedAdmin()
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
    } catch (error) {
      console.error('Unable to save accounts to local storage.', error)
    }
  }, [accounts, ready])

  useEffect(() => {
    try {
      if (user) {
        window.localStorage.setItem(SESSION_KEY, JSON.stringify(user))
      } else {
        window.localStorage.removeItem(SESSION_KEY)
      }
    } catch (error) {
      console.error('Unable to save the current session to local storage.', error)
    }
  }, [user])

  async function signIn(email: string, password: string) {
    if (!ready) throw new Error('Authentication is still loading. Try again shortly.')
    const account = accounts.find(
      (item) => item.email === email.trim().toLowerCase(),
    )
    if (!account || (await hashPassword(password, account.salt)) !== account.passwordHash) {
      throw new Error('The email or password is incorrect.')
    }
    setUser(toUser(account))
  }

  async function signUp(name: string, email: string, password: string) {
    const normalizedEmail = email.trim().toLowerCase()
    if (accounts.some((account) => account.email === normalizedEmail)) {
      throw new Error('An account with this email already exists.')
    }
    const salt = createSalt()
    const account: AuthAccount = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      role: 'student',
      salt,
      passwordHash: await hashPassword(password, salt),
    }
    setAccounts((current) => [...current, account])
    setUser(toUser(account))
  }

  function signOut() {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, ready, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}
