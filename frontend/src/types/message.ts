export interface Conversation {
  id: string
  participants: MessageParticipant[]
  lastMessage: LastMessage
  unreadCount: number
  isOnline: boolean
  isTyping?: boolean
}

export interface MessageParticipant {
  id: string
  name: string
  avatar: string
}

export interface LastMessage {
  text: string
  createdAt: string
  senderId: string
}

export interface Message {
  id: string
  conversationId: string
  senderId: string
  text: string
  media?: string
  createdAt: string
  readAt?: string
  reactions?: MessageReaction[]
}

export interface MessageReaction {
  userId: string
  emoji: string
}
