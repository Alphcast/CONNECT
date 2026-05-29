export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  avatar: string
  coverPhoto: string
  bio: string
  location: string
  workplace: string
  education: string
  relationshipStatus: string
  birthday: string
  followers: number
  following: number
  friends: number
  mutualFriends?: MutualFriend[]
  photos: string[]
  joinedDate: string
  isLive?: boolean
  liveStreamTitle?: string
  liveViewers?: number
}

export interface MutualFriend {
  id: string
  name: string
  avatar: string
}

export interface FriendRequest {
  id: string
  userId: string
  userName: string
  userAvatar: string
  mutualFriends: number
  createdAt: string
}

export interface FriendSuggestion {
  id: string
  name: string
  avatar: string
  mutualFriends: number
}
