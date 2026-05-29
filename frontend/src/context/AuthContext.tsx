import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { User } from '../types'
import { users as allUsers, currentUser } from '../data/mockData'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  signup: (data: { firstName: string; lastName: string; email: string; password: string; birthday: string; gender: string }) => Promise<boolean>
  logout: () => void
  updateUser: (data: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('fb_user')
    return stored ? JSON.parse(stored) : null
  })

  const login = useCallback(async (email: string): Promise<boolean> => {
    const found = allUsers.find(u => u.email === email) || currentUser
    setUser(found)
    localStorage.setItem('fb_user', JSON.stringify(found))
    return true
  }, [])

  const signup = useCallback(async (data: { firstName: string; lastName: string; email: string; password: string; birthday: string; gender: string }): Promise<boolean> => {
    const newUser: User = {
      id: `user_${Date.now()}`,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      avatar: '',
      coverPhoto: '',
      bio: '',
      location: '',
      workplace: '',
      education: '',
      relationshipStatus: '',
      birthday: data.birthday,
      followers: 0,
      following: 0,
      friends: 0,
      photos: [],
      joinedDate: new Date().toISOString(),
    }
    setUser(newUser)
    localStorage.setItem('fb_user', JSON.stringify(newUser))
    return true
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('fb_user')
  }, [])

  const updateUser = useCallback((data: Partial<User>) => {
    setUser(prev => {
      if (!prev) return prev
      const updated = { ...prev, ...data }
      localStorage.setItem('fb_user', JSON.stringify(updated))
      return updated
    })
  }, [])

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
