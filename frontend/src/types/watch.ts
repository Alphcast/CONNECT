export interface WatchVideo {
  id: string
  title: string
  channelName: string
  channelAvatar: string
  views: number
  createdAt: string
  duration: string
  category: string
  thumbnailUrl: string
  description: string
  likes: number
  comments: number
  isLive?: boolean
  liveViewers?: number
}

export interface LiveParticipant {
  id: string
  name: string
  avatar: string
  isHost: boolean
  isMuted: boolean
  videoOn: boolean
}

export interface LiveStream {
  id: string
  title: string
  channelName: string
  channelAvatar: string
  viewerCount: number
  category: string
  thumbnailUrl: string
  isLive: boolean
  participants: LiveParticipant[]
}
