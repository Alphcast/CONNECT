import { useState } from 'react'
import { Search, Phone, Video, Info, Smile, Send, ArrowLeft } from 'lucide-react'
import MainLayout from '../components/layout/MainLayout'
import Avatar from '../components/common/Avatar'
import Message from '../components/messenger/Message'
import { conversations, getConversationMessages } from '../data/mockData'
import { useAuth } from '../context/AuthContext'
import { formatTimeAgo } from '../utils/formatters'

export default function MessagesPage() {
  const { user } = useAuth()
  const [activeConvId, setActiveConvId] = useState(conversations[0]?.id || '')
  const [showChat, setShowChat] = useState(false)
  const [text, setText] = useState('')

  const activeConv = conversations.find(c => c.id === activeConvId)
  const activeMessages = activeConvId ? getConversationMessages(activeConvId) : []

  const otherParticipant = (convId: string) => {
    const conv = conversations.find(c => c.id === convId)
    return conv?.participants.find(p => p.id !== user?.id)
  }

  const handleSend = () => {
    if (!text.trim()) return
    setText('')
  }

  const openChat = (convId: string) => {
    setActiveConvId(convId)
    setShowChat(true)
  }

  return (
    <MainLayout showRightSidebar={false}>
      <div className="max-w-none -mx-4">
        <div className="flex h-[calc(100vh-56px-32px)] bg-white shadow-sm overflow-hidden">
          {/* Conversation list: hidden on mobile when chat is open */}
          <div className={`w-[280px] md:w-[320px] lg:w-[360px] border-r border-gray-200 flex flex-col flex-shrink-0 ${showChat ? 'hidden md:flex' : 'flex'}`}>
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-xl font-bold">{user?.firstName}</h2>
              <div className="relative mt-2">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search Messenger"
                  className="w-full bg-gray-100 rounded-full py-2 pl-9 pr-4 text-sm"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {conversations.map(conv => {
                const other = otherParticipant(conv.id)
                return (
                  <button
                    key={conv.id}
                    onClick={() => openChat(conv.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors ${activeConvId === conv.id ? 'bg-gray-50' : ''}`}
                  >
                    <div className="relative">
                      <Avatar src={other?.avatar} name={other?.name || ''} size="md" isOnline={conv.isOnline} />
                    </div>
                    <div className="flex-1 text-left min-w-0">
                      <p className={`text-sm ${conv.unreadCount > 0 ? 'font-semibold' : ''}`}>{other?.name}</p>
                      <p className={`text-xs truncate ${conv.unreadCount > 0 ? 'font-semibold' : 'text-gray-500'}`}>
                        {conv.lastMessage.text}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs text-gray-400">{formatTimeAgo(conv.lastMessage.createdAt)}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Chat Area: full width on mobile */}
          {activeConv && otherParticipant(activeConv.id) ? (
            <div className={`flex-1 flex flex-col ${!showChat ? 'hidden md:flex' : 'flex'}`}>
              {/* Chat Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <button className="md:hidden p-1 mr-1" onClick={() => setShowChat(false)}>
                    <ArrowLeft size={20} className="text-gray-500" />
                  </button>
                  <Avatar
                    src={otherParticipant(activeConv.id)?.avatar}
                    name={otherParticipant(activeConv.id)?.name || ''}
                    size="md"
                    isOnline={activeConv.isOnline}
                  />
                  <div>
                    <p className="font-semibold text-sm">{otherParticipant(activeConv.id)?.name}</p>
                    <p className="text-xs text-green-500">{activeConv.isOnline ? 'Active' : 'Offline'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button className="p-2 hover:bg-gray-100 rounded-full"><Phone size={18} className="text-gray-500" /></button>
                  <button className="p-2 hover:bg-gray-100 rounded-full"><Video size={18} className="text-gray-500" /></button>
                  <button className="p-2 hover:bg-gray-100 rounded-full"><Info size={18} className="text-gray-500" /></button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-1">
                {activeMessages.map(msg => (
                  <Message key={msg.id} message={msg} />
                ))}
              </div>

              {/* Input */}
              <div className="px-4 py-3 border-t border-gray-200">
                <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2">
                  <button className="text-gray-400 hover:text-gray-600"><Smile size={20} /></button>
                  <input
                    type="text"
                    placeholder="Aa"
                    className="flex-1 bg-transparent text-sm focus:outline-none"
                    value={text}
                    onChange={e => setText(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSend()}
                  />
                  <button
                    className={`${text.trim() ? 'text-blue-600' : 'text-gray-300'}`}
                    disabled={!text.trim()}
                    onClick={handleSend}
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className={`flex-1 items-center justify-center text-gray-400 ${!showChat ? 'flex' : 'hidden md:flex'}`}>
              <div className="text-center">
                <MessageCircle size={64} className="mx-auto mb-4" />
                <p className="text-lg">Select a conversation</p>
                <p className="text-sm">Choose from your existing conversations</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  )
}

function MessageCircle(props: any) {
  return (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  )
}
