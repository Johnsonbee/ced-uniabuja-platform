import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { User } from '@/types'
import api from '@/services/api'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (identifier: string, password: string) => Promise<void>
  logout: () => Promise<void>
  hasRole: (role: string) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('ced_token')
      const savedUser = localStorage.getItem('ced_user')

      if (token && savedUser) {
        try {
          setUser(JSON.parse(savedUser))
          // Verify token is still valid
          const freshUser = await api.getMe()
          setUser(freshUser)
          localStorage.setItem('ced_user', JSON.stringify(freshUser))
        } catch {
          localStorage.removeItem('ced_token')
          localStorage.removeItem('ced_user')
          setUser(null)
        }
      }
      setIsLoading(false)
    }
    initAuth()
  }, [])

  const login = useCallback(async (identifier: string, password: string) => {
    const response = await api.login({ identifier, password })
    localStorage.setItem('ced_token', response.token)
    localStorage.setItem('ced_user', JSON.stringify(response.user))
    setUser(response.user)
  }, [])

  const logout = useCallback(async () => {
    try {
      await api.logout()
    } finally {
      localStorage.removeItem('ced_token')
      localStorage.removeItem('ced_user')
      setUser(null)
    }
  }, [])

  const hasRole = useCallback((role: string) => {
    return user?.role === role
  }, [user])

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
