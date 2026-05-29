import { Bell } from 'lucide-react'
import { useState } from 'react'
import { notifications } from '../../data/mockData'
import Avatar from '../common/Avatar'
import { formatTimeAgo } from '../../utils/formatters'

export default function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const [notifs, setNotifs] = useState(notifications)
  const unreadCount = notifs.filter(n => !n.read).length

  const markAllRead = () => {
    setNotifs(prev => prev.map(n => ({ ...n, read: true })))
  }

  return (
    <div className="relative">
      <button
        className="p-2 hover:bg-gray-100 rounded-full relative"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Bell size={20} className="text-gray-600" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-[360px] bg-white rounded-xl shadow-2xl border border-gray-100 z-50 max-h-[560px] overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
            <h2 className="text-xl font-bold">Notifications</h2>
            {unreadCount > 0 && (
              <button onClick={markAllRead} className="text-blue-600 text-sm font-semibold hover:underline">
                Mark all as read
              </button>
            )}
          </div>

          <div className="overflow-y-auto max-h-[480px]">
            {notifs.map(notif => (
              <div
                key={notif.id}
                className={`flex items-start gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors ${!notif.read ? 'bg-blue-50' : ''}`}
              >
                <div className="flex-shrink-0 relative">
                  {notif.userAvatar !== undefined ? (
                    <Avatar src={notif.userAvatar} name={notif.userName || ''} size="md" />
                  ) : (
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                      {getNotificationIcon(notif.type)}
                    </div>
                  )}
                  {!notif.read && (
                    <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-blue-600 rounded-full border-2 border-white" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm leading-tight">
                    {notif.type === 'friend_request' && (
                      <><span className="font-semibold">{notif.userName}</span> sent you a friend request</>
                    )}
                    {notif.type === 'friend_accept' && (
                      <><span className="font-semibold">{notif.userName}</span> accepted your friend request</>
                    )}
                    {notif.type === 'like' && (
                      <><span className="font-semibold">{notif.userName}</span> liked your post</>
                    )}
                    {notif.type === 'comment' && (
                      <><span className="font-semibold">{notif.userName}</span> commented on your post</>
                    )}
                    {notif.type === 'birthday' && (
                      <><span className="font-semibold">{notif.userName}</span>'s birthday is today</>
                    )}
                    {notif.type === 'group_invite' && (
                      <><span className="font-semibold">{notif.userName}</span> invited you to join {notif.groupName}</>
                    )}
                    {notif.type === 'tag' && (
                      <><span className="font-semibold">{notif.userName}</span> tagged you in a post</>
                    )}
                    {notif.type === 'live_video' && (
                      <>🔴 {notif.description}</>
                    )}
                    {notif.type === 'memory' && (
                      <>📌 {notif.description}</>
                    )}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{formatTimeAgo(notif.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {isOpen && <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />}
    </div>
  )
}

function getNotificationIcon(type: string): string {
  const icons: Record<string, string> = {
    friend_request: '👤',
    friend_accept: '✅',
    like: '👍',
    comment: '💬',
    share: '↗️',
    birthday: '🎂',
    group_invite: '👥',
    event_invite: '📅',
    watch_video: '📺',
    live_video: '🔴',
    memory: '📌',
    tag: '🏷️',
  }
  return icons[type] || '🔔'
}
