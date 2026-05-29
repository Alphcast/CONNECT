export interface JobPost {
  id: string
  userId: string
  userName: string
  userAvatar: string
  type: 'seeking' | 'hiring'
  title: string
  description: string
  location?: string
  salary?: string
  employmentType?: 'full-time' | 'part-time' | 'contract' | 'internship' | 'freelance'
  category: string
  createdAt: string
  applications: number
}
