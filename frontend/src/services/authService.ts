import { api } from './api'
import type { LoginCredentials, AuthResponse } from '../types'

export const authService = {
  login: (credentials: LoginCredentials) =>
    api.post<AuthResponse>('/auth/login', credentials),

  signup: (data: any) =>
    api.post<AuthResponse>('/auth/signup', data),

  logout: () => {
    localStorage.removeItem('fb_token')
    localStorage.removeItem('fb_user')
  },

  getProfile: () =>
    api.get<any>('/auth/profile'),
}
