import { MessageCircle } from 'lucide-react'
import { useMessenger } from '../../context/MessengerContext'
import { useAuth } from '../../context/AuthContext'
import Avatar from '../common/Avatar'
import { formatTimeAgo } from '../../utils/formatters'

export default function MessengerPreview() {
  const { conversations, setActiveConversation, isOpen, setOpen } = useMessenger()
  const { user } = useAuth()

  const unreadTotal = conversations.reduce((acc, c) => acc + c.unreadCount, 0)

  return (
    <div className="relative">
      <button
        className="p-2 hover:bg-gray-100 rounded-full relative"
        onClick={() => setOpen(!isOpen)}
      >
        <MessageCircle size={20} className="text-gray-600" />
        {unreadTotal > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
            {unreadTotal > 9 ? '9+' : unreadTotal}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-[360px] bg-white rounded-xl shadow-2xl border border-gray-100 z-50 max-h-[500px] overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Chats</h2>
              <div className="flex gap-2">
                <button className="p-1.5 hover:bg-gray-100 rounded-full">
                  <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </button>
                <button className="p-1.5 hover:bg-gray-100 rounded-full">
                  <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                </button>
              </div>
            </div>
            <div className="mt-2">
              <input
                type="text"
                placeholder="Search Messenger"
                className="w-full bg-gray-100 rounded-full py-2 px-4 text-sm"
              />
            </div>
          </div>

          <div className="overflow-y-auto max-h-[400px]">
            {conversations.map(conv => {
              const other = conv.participants.find(p => p.id !== user?.id)
              return (
                <button
                  key={conv.id}
                  className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition-colors"
                  onClick={() => {
                    setActiveConversation(conv)
                    setOpen(false)
                  }}
                >
                  <div className="relative">
                    <Avatar src={other?.avatar} name={other?.name || ''} size="md" isOnline={conv.isOnline} />
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <p className={`text-sm ${conv.unreadCount > 0 ? 'font-semibold' : ''}`}>{other?.name}</p>
                    <p className={`text-xs truncate ${conv.unreadCount > 0 ? 'font-semibold text-gray-800' : 'text-gray-500'}`}>
                      {conv.lastMessage.text}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs text-gray-400">{formatTimeAgo(conv.lastMessage.createdAt)}</p>
                    {conv.unreadCount > 0 && (
                      <span className="inline-block mt-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
