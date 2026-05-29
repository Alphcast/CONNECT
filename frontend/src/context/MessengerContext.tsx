import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Conversation, Message } from '../types'
import { getUserConversations, getConversationMessages } from '../data/mockData'

interface MessengerContextType {
  conversations: Conversation[]
  activeConversation: Conversation | null
  activeMessages: Message[]
  setActiveConversation: (conv: Conversation | null) => void
  sendMessage: (text: string) => void
  isOpen: boolean
  setOpen: (open: boolean) => void
}

const MessengerContext = createContext<MessengerContextType | null>(null)

export function MessengerProvider({ children, userId }: { children: ReactNode; userId: string }) {
  const [conversations] = useState<Conversation[]>(getUserConversations(userId))
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null)
  const [activeMessages, setActiveMessages] = useState<Message[]>([])
  const [isOpen, setOpen] = useState(false)

  const handleSetActiveConversation = (conv: Conversation | null) => {
    setActiveConversation(conv)
    if (conv) {
      setActiveMessages(getConversationMessages(conv.id))
    } else {
      setActiveMessages([])
    }
  }

  const sendMessage = (text: string) => {
    if (!activeConversation) return
    const newMessage: Message = {
      id: `msg_${Date.now()}`,
      conversationId: activeConversation.id,
      senderId: userId,
      text,
      createdAt: new Date().toISOString(),
    }
    setActiveMessages(prev => [...prev, newMessage])
  }

  return (
    <MessengerContext.Provider value={{
      conversations,
      activeConversation,
      activeMessages,
      setActiveConversation: handleSetActiveConversation,
      sendMessage,
      isOpen,
      setOpen,
    }}>
      {children}
    </MessengerContext.Provider>
  )
}

export function useMessenger() {
  const context = useContext(MessengerContext)
  if (!context) throw new Error('useMessenger must be used within MessengerProvider')
  return context
}
