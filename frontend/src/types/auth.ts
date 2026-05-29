export interface LoginCredentials {
  email: string
  password: string
}

export interface SignupData {
  firstName: string
  lastName: string
  email: string
  password: string
  birthday: string
  gender: 'male' | 'female' | 'custom'
}

export interface AuthResponse {
  user: UserSummary
  token: string
}

export interface UserSummary {
  id: string
  firstName: string
  lastName: string
  email: string
  avatar: string
  coverPhoto?: string
}
