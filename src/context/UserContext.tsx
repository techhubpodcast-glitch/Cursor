import React, { createContext, useContext, useState, ReactNode } from 'react'

interface User {
  id?: number
  name: string
  email: string
  age?: number
  gender?: string
  sleep_hours?: number
  stress_level?: string
  dietary_preferences?: string
  health_concerns?: string
  activity_level?: string
}

interface DoshaResult {
  id?: number
  primary_dosha: string
  secondary_dosha?: string
  scores: {
    vata: number
    pitta: number
    kapha: number
  }
  recommendations?: any
}

interface UserContextType {
  user: User | null
  doshaResult: DoshaResult | null
  setUser: (user: User | null) => void
  setDoshaResult: (result: DoshaResult | null) => void
  updateUser: (updates: Partial<User>) => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export const useUser = () => {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

interface UserProviderProps {
  children: ReactNode
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [doshaResult, setDoshaResult] = useState<DoshaResult | null>(null)

  const updateUser = (updates: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...updates } : null)
  }

  const value = {
    user,
    doshaResult,
    setUser,
    setDoshaResult,
    updateUser
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}
