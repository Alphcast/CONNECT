import { useState } from 'react'
import { Bell, Settings } from 'lucide-react'
import MainLayout from '../components/layout/MainLayout'
import Card from '../components/common/Card'
import { notifications } from '../data/mockData'
import { formatTimeAgo } from '../utils/formatters'

const filters = ['All', 'Unread', 'Friend Requests', 'Likes', 'Comments']

export default function NotificationsPage() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All'
    ? notifications
    : activeFilter === 'Unread'
      ? notifications.filter(n => !n.read)
      : notifications.filter(n => n.type === activeFilter.toLowerCase().replace(' ', '_'))

  return (
    <MainLayout>
      <div className="max-w-[680px] mx-auto">
        <Card className="overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h1 className="text-2xl font-bold">Notifications</h1>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Settings size={20} className="text-gray-500" />
            </button>
          </div>

          <div className="flex gap-2 px-4 py-3 border-b border-gray-200 overflow-x-auto">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap ${activeFilter === filter ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div>
            {filtered.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Bell size={48} className="mx-auto mb-3 text-gray-300" />
                <p>No notifications</p>
              </div>
            ) : (
              filtered.map(notif => (
                <div
                  key={notif.id}
                  className={`flex items-start gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors ${!notif.read ? 'bg-blue-50' : ''}`}
                >
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-xl flex-shrink-0">
                    {getIcon(notif.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm leading-tight">{notif.description}</p>
                    <p className="text-xs text-gray-400 mt-1">{formatTimeAgo(notif.createdAt)}</p>
                  </div>
                  {!notif.read && (
                    <span className="w-2.5 h-2.5 bg-blue-600 rounded-full flex-shrink-0 mt-2" />
                  )}
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </MainLayout>
  )
}

function getIcon(type: string): string {
  const icons: Record<string, string> = {
    friend_request: '👤',
    friend_accept: '✅',
    like: '👍',
    comment: '💬',
    share: '↗️',
    tag: '🏷️',
    birthday: '🎂',
    group_invite: '👥',
    event_invite: '📅',
    watch_video: '📺',
    live_video: '🔴',
    memory: '📌',
  }
  return icons[type] || '🔔'
}
