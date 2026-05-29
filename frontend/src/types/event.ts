export interface EventItem {
  id: string
  userId: string
  userName: string
  userAvatar: string
  title: string
  description: string
  date: string
  time: string
  location: string
  locationType: 'online' | 'in-person'
  category: string
  coverImage: string
  attendees: number
  maxAttendees?: number
  isInterested: boolean
  isGoing: boolean
  createdAt: string
}
