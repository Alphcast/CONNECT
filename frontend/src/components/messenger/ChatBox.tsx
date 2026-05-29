import { useState, useRef, useEffect } from 'react'
import { X, Send, Phone, Video, Smile } from 'lucide-react'
import { useMessenger } from '../../context/MessengerContext'
import { useAuth } from '../../context/AuthContext'
import Message from './Message'
import Avatar from '../common/Avatar'
import CallOverlay from './CallOverlay'

export default function ChatBox() {
  const { activeConversation, activeMessages, sendMessage, setActiveConversation } = useMessenger()
  const { user } = useAuth()
  const [text, setText] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [call, setCall] = useState<'audio' | 'video' | null>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeMessages])

  if (!activeConversation) return null

  const other = activeConversation.participants.find(p => p.id !== user?.id)
  if (!other) return null

  return (
    <>
      <div className="fixed bottom-0 right-4 w-[340px] bg-white rounded-t-xl shadow-2xl z-50 flex flex-col" style={{ height: '455px' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Avatar src={other.avatar} name={other.name} size="sm" isOnline={activeConversation.isOnline} />
            <div>
              <p className="font-semibold text-sm">{other.name}</p>
              <p className="text-xs text-green-500">
                {activeConversation.isTyping ? 'typing...' : activeConversation.isOnline ? 'Active' : 'Offline'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button className="p-1.5 hover:bg-gray-100 rounded-full" onClick={() => setCall('audio')}>
              <Phone size={16} className="text-gray-500" />
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded-full" onClick={() => setCall('video')}>
              <Video size={16} className="text-gray-500" />
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded-full" onClick={() => setActiveConversation(null)}>
              <X size={16} className="text-gray-500" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {activeMessages.map(msg => (
            <Message key={msg.id} message={msg} />
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="px-4 py-3 border-t border-gray-200">
          <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-1.5">
            <button className="text-gray-400 hover:text-gray-600">
              <Smile size={20} />
            </button>
            <input
              type="text"
              placeholder="Aa"
              className="flex-1 bg-transparent text-sm focus:outline-none"
              value={text}
              onChange={e => setText(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && text.trim()) {
                  sendMessage(text.trim())
                  setText('')
                }
              }}
            />
            <button
              className={`${text.trim() ? 'text-blue-600' : 'text-gray-300'}`}
              disabled={!text.trim()}
              onClick={() => {
                if (text.trim()) {
                  sendMessage(text.trim())
                  setText('')
                }
              }}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Call Overlay */}
      {call && (
        <CallOverlay
          type={call}
          participant={other}
          onEnd={() => setCall(null)}
        />
      )}
    </>
  )
}
