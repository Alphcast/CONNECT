import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Search, Menu, Bell, MessageCircle, Settings, LogOut, Moon, Sun, Play, Briefcase, Calendar, Brain, Sparkles } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import SearchBar from '../common/SearchBar'
import Avatar from '../common/Avatar'
import Dropdown from '../common/Dropdown'
import NotificationDropdown from '../notifications/NotificationDropdown'
import MessengerPreview from '../messenger/MessengerPreview'

export default function Header() {
  const { user, logout } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const location = useLocation()
  const [showSearch, setShowSearch] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white shadow-sm h-14 px-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Link to="/" className="flex-shrink-0">
          <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-full flex items-center justify-center shadow-sm">
            <Sparkles size={20} className="text-white" />
          </div>
        </Link>
        <div className="hidden md:block">
          <SearchBar />
        </div>
        <button className="md:hidden p-2 hover:bg-gray-100 rounded-full" onClick={() => setShowSearch(!showSearch)}>
          <Search size={20} className="text-gray-500" />
        </button>
      </div>

      <div className="flex items-center gap-2">
        <Dropdown
          align="right"
          trigger={
            <button className="p-2 hover:bg-gray-100 rounded-full relative">
              <Menu size={20} className="text-gray-600" />
            </button>
          }
        >
          <div className="p-2">
            <button
              onClick={toggleTheme}
              className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
              <span className="text-sm">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
            <button
              onClick={() => navigate('/settings')}
              className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg"
            >
              <Settings size={20} />
              <span className="text-sm">Settings & Privacy</span>
            </button>
            <button
              onClick={() => navigate('/jobs')}
              className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg"
            >
              <Briefcase size={20} />
              <span className="text-sm">Job Board</span>
            </button>
            <button
              onClick={() => navigate('/events')}
              className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg"
            >
              <Calendar size={20} />
              <span className="text-sm">Events</span>
            </button>
            <button
              onClick={() => navigate('/ai')}
              className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg"
            >
              <Brain size={20} />
              <span className="text-sm">AI Content</span>
            </button>
            <button onClick={logout} className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg text-red-500">
              <LogOut size={20} />
              <span className="text-sm">Log Out</span>
            </button>
          </div>
        </Dropdown>

        <button
          onClick={() => navigate('/watch')}
          className="p-2 hover:bg-gray-100 rounded-full relative"
        >
          <Play size={20} className={`text-gray-600 ${location.pathname.startsWith('/watch') ? 'text-blue-600' : ''}`} />
        </button>

        <MessengerPreview />

        <NotificationDropdown />

        <Dropdown
          align="right"
          trigger={
            <button className="flex items-center gap-1 p-1 hover:bg-gray-100 rounded-full">
              <Avatar src={user?.avatar} name={`${user?.firstName} ${user?.lastName}`} size="sm" />
            </button>
          }
        >
          <div className="p-2 min-w-[250px]">
            <Link to="/profile" className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg">
              <Avatar src={user?.avatar} name={`${user?.firstName} ${user?.lastName}`} size="md" />
              <div>
                <p className="font-semibold text-sm">{user?.firstName} {user?.lastName}</p>
                <p className="text-xs text-gray-500">See your profile</p>
              </div>
            </Link>
            <hr className="my-2" />
            <Link to="/settings" className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg">
              <Settings size={20} className="text-gray-500" />
              <span className="text-sm">Settings & Privacy</span>
            </Link>
            <Link to="/jobs" className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg">
              <Briefcase size={20} className="text-gray-500" />
              <span className="text-sm">Job Board</span>
            </Link>
            <Link to="/events" className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg">
              <Calendar size={20} className="text-gray-500" />
              <span className="text-sm">Events</span>
            </Link>
            <Link to="/ai" className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg">
              <Brain size={20} className="text-gray-500" />
              <span className="text-sm">AI Content</span>
            </Link>
            <button onClick={logout} className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg text-red-500">
              <LogOut size={20} />
              <span className="text-sm">Log Out</span>
            </button>
          </div>
        </Dropdown>
      </div>
    </header>
  )
}
