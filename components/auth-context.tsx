'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

interface AuthContextType {
  currentUser: string | null
  login: (username: string) => void
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load user from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('likeminds-user')
    if (stored) {
      setCurrentUser(stored)
    }
    setIsLoading(false)
  }, [])

  const login = (username: string) => {
    setCurrentUser(username)
    localStorage.setItem('likeminds-user', username)
  }

  const logout = () => {
    setCurrentUser(null)
    localStorage.removeItem('likeminds-user')
    // Clear user-specific data
    localStorage.removeItem(`completions-${currentUser}`)
  }

  return (
    <AuthContext.Provider value={{ currentUser, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
