import { Link } from 'react-router-dom'
import { User, Users, Clock, Bookmark, Play, Store, Flag, Calendar, ChevronDown, MessageCircle, Briefcase, Brain } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import Avatar from '../common/Avatar'

const shortcuts = [
  { label: 'Photography Enthusiasts', icon: '📸' },
  { label: 'Tech Innovators', icon: '💻' },
  { label: 'Fitness Warriors', icon: '💪' },
  { label: 'Bay Area Hikers', icon: '🥾' },
]

const exploreLinks = [
  { label: 'Friends', icon: Users, path: '/friends' },
  { label: 'Pages', icon: Flag, path: '/pages' },
  { label: 'Groups', icon: Users, path: '/groups' },
  { label: 'Watch', icon: Play, path: '/watch' },
  { label: 'Marketplace', icon: Store, path: '/marketplace' },
  { label: 'Messages', icon: MessageCircle, path: '/messages' },
  { label: 'Memories', icon: Clock, path: '/memories' },
  { label: 'Saved', icon: Bookmark, path: '/saved' },
  { label: 'Job Board', icon: Briefcase, path: '/jobs' },
  { label: 'Events', icon: Calendar, path: '/events' },
  { label: 'AI Content', icon: Brain, path: '/ai' },
]

export default function LeftSidebar() {
  const { user } = useAuth()

  return (
    <aside className="fixed left-0 top-14 bottom-0 w-[280px] overflow-y-auto hidden lg:block bg-white p-2 scrollbar-thin z-30">
      <div className="space-y-1">
        <Link
          to="/profile"
          className="flex items-center gap-3 px-3 py-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Avatar src={user?.avatar} name={`${user?.firstName} ${user?.lastName}`} size="md" />
          <span className="font-semibold text-sm">{user?.firstName} {user?.lastName}</span>
        </Link>

        {exploreLinks.map(link => {
          const Icon = link.icon
          return (
            <Link
              key={link.path}
              to={link.path}
              className="flex items-center gap-3 px-3 py-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center">
                <Icon size={20} className="text-blue-600" />
              </div>
              <span className="text-sm">{link.label}</span>
            </Link>
          )
        })}
      </div>

      <hr className="my-3 mx-3" />

      <div className="px-3 mb-2">
        <h3 className="text-gray-500 font-semibold text-xs uppercase">Your Shortcuts</h3>
      </div>

      <div className="space-y-1">
        {shortcuts.map(shortcut => (
          <button
            key={shortcut.label}
            className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-100 rounded-lg transition-colors text-left"
          >
            <span className="text-xl">{shortcut.icon}</span>
            <span className="text-sm">{shortcut.label}</span>
          </button>
        ))}
        <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-100 rounded-lg transition-colors">
          <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center">
            <ChevronDown size={18} className="text-gray-600" />
          </div>
          <span className="text-sm">See more</span>
        </button>
      </div>

      <div className="px-3 mt-4 mb-2">
        <p className="text-xs text-gray-400">
          Privacy · Terms · Advertising · Ad Choices · Cookies · More · Meta © 2026
        </p>
      </div>
    </aside>
  )
}
