import type { ReactionType, MediaItem, Comment } from './index'

export interface Post {
  id: string
  userId: string
  userName: string
  userAvatar: string
  userAvatarFallback?: string
  content: string
  media?: MediaItem[]
  privacy: 'public' | 'friends' | 'onlyme'
  createdAt: string
  updatedAt?: string
  likes: number
  comments: Comment[]
  shares: number
  userReaction?: ReactionType
  topReactions: { type: ReactionType; count: number }[]
}

export interface CreatePostData {
  content: string
  media?: File[]
  privacy: 'public' | 'friends' | 'onlyme'
}
