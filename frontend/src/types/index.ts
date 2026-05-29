export * from './auth'
export * from './user'
export * from './post'
export * from './message'
export * from './notification'
export * from './group'
export * from './marketplace'
export * from './page'
export * from './watch'
export * from './job'
export * from './event'

export interface Reaction {
  type: ReactionType
  count: number
  users: string[]
}

export type ReactionType = 'like' | 'love' | 'care' | 'haha' | 'wow' | 'sad' | 'angry'

export interface MediaItem {
  id: string
  url: string
  type: 'image' | 'video'
  width?: number
  height?: number
}

export interface Story {
  id: string
  userId: string
  userName: string
  userAvatar: string
  mediaUrl: string
  type: 'image' | 'video' | 'text'
  text?: string
  createdAt: string
  viewed: boolean
  expiresIn?: number
}

export interface Comment {
  id: string
  postId: string
  userId: string
  userName: string
  userAvatar: string
  text: string
  createdAt: string
  likes: number
  replies?: Comment[]
}
