export interface AppNotification {
  id: string
  type: NotificationType
  title: string
  description: string
  userAvatar?: string
  userName?: string
  postContent?: string
  groupName?: string
  eventName?: string
  createdAt: string
  read: boolean
  link: string
}

export type NotificationType =
  | 'friend_request'
  | 'friend_accept'
  | 'like'
  | 'comment'
  | 'share'
  | 'tag'
  | 'birthday'
  | 'group_invite'
  | 'event_invite'
  | 'watch_video'
  | 'live_video'
  | 'memory'
