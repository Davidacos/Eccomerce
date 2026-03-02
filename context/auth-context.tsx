'use client'

import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import { users, type User } from '@/lib/mock-data'

type AuthUser = Omit<User, 'password'>

type AuthContextType = {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (email: string, password: string) => { success: boolean; error?: string }
  register: (name: string, email: string, password: string) => { success: boolean; error?: string }
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

let nextId = users.length + 1
const userStore = [...users]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)

  const login = useCallback(
    (email: string, password: string): { success: boolean; error?: string } => {
      const found = userStore.find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      )
      if (!found) return { success: false, error: 'No account found with that email.' }
      // Mock password check (in production: bcrypt compare)
      if (found.password !== `hashed_pw_${found.id}` && password !== 'password') {
        return { success: false, error: 'Incorrect password.' }
      }
      setUser({ id: found.id, name: found.name, email: found.email })
      return { success: true }
    },
    []
  )

  const register = useCallback(
    (name: string, email: string, _password: string): { success: boolean; error?: string } => {
      const exists = userStore.find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      )
      if (exists) return { success: false, error: 'An account with that email already exists.' }
      const newUser: User = {
        id: nextId++,
        name,
        email,
        password: `hashed_pw_${nextId}`,
      }
      userStore.push(newUser)
      setUser({ id: newUser.id, name: newUser.name, email: newUser.email })
      return { success: true }
    },
    []
  )

  const logout = useCallback(() => setUser(null), [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
