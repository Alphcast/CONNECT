export interface BusinessPage {
  id: string
  name: string
  category: string
  avatar: string
  coverPhoto: string
  description: string
  followers: number
  likes: number
  isLiked: boolean
  isFollowed: boolean
  website?: string
  phone?: string
  email?: string
  address?: string
  rating?: number
  reviews?: number
}

export interface PagePost {
  id: string
  pageId: string
  pageName: string
  pageAvatar: string
  content: string
  media?: { url: string; type: 'image' | 'video' }[]
  createdAt: string
  likes: number
  comments: number
  shares: number
}
