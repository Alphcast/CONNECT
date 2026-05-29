import { useState } from 'react'
import { Users, Globe, Lock, Bell, BellOff, Share2, MoreHorizontal } from 'lucide-react'
import type { Group } from '../../types'
import Avatar from '../common/Avatar'
import Button from '../common/Button'
import { formatCount } from '../../utils/formatters'

interface GroupHeaderProps {
  group: Group
  onToggleJoin: () => void
}

export default function GroupHeader({ group, onToggleJoin }: GroupHeaderProps) {
  const [notifications, setNotifications] = useState(group.isJoined)

  const privacyIcon = group.privacy === 'public' ? Globe : group.privacy === 'private' ? Lock : Users
  const privacyLabel = group.privacy === 'public' ? 'Public group' : group.privacy === 'private' ? 'Private group' : 'Closed group'

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="h-48 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600" />
      <div className="px-6 pb-4 -mt-12">
        <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4">
          <div className="border-4 border-white rounded-full shadow-md">
            <Avatar src={group.avatar} name={group.name} size="2xl" />
          </div>
          <div className="flex-1 text-center sm:text-left mt-2 sm:mt-0">
            <h1 className="text-2xl font-bold">{group.name}</h1>
            <div className="flex items-center justify-center sm:justify-start gap-2 text-sm text-gray-500 mt-1">
              <privacyIcon size={14} />
              <span>{privacyLabel}</span>
              <span>·</span>
              <Users size={14} />
              <span>{formatCount(group.memberCount)} members</span>
              <span>·</span>
              <span>{group.recentPosts} posts today</span>
            </div>
          </div>
          <div className="flex gap-2 pb-1">
            {group.isJoined && (
              <button
                onClick={() => setNotifications(!notifications)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                {notifications ? <Bell size={18} className="text-gray-500" /> : <BellOff size={18} className="text-gray-500" />}
              </button>
            )}
            <button className="p-2 hover:bg-gray-100 rounded-full"><Share2 size={18} className="text-gray-500" /></button>
            <button className="p-2 hover:bg-gray-100 rounded-full"><MoreHorizontal size={18} className="text-gray-500" /></button>
            <Button
              onClick={onToggleJoin}
              variant={group.isJoined ? 'secondary' : 'primary'}
            >
              {group.isJoined ? 'Joined' : 'Join Group'}
            </Button>
          </div>
        </div>
        <p className="text-sm text-gray-600 mt-4 text-center sm:text-left">{group.description}</p>
      </div>
      <div className="border-t border-gray-200 px-6">
        <div className="flex gap-1 -mb-px">
          {['Discussion', 'Featured', 'About', 'Members', 'Media', 'Files'].map(tab => (
            <button
              key={tab}
              className={`px-4 py-3 text-sm font-semibold border-b-2 whitespace-nowrap ${tab === 'Discussion' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
