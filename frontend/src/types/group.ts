export interface Group {
  id: string
  name: string
  coverPhoto: string
  avatar: string
  memberCount: number
  isJoined: boolean
  privacy: 'public' | 'private' | 'closed'
  description: string
  recentPosts: number
}

export interface GroupPost {
  id: string
  groupId: string
  userId: string
  userName: string
  userAvatar: string
  content: string
  createdAt: string
  likes: number
  comments: number
}
