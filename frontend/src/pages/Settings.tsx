import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import MainLayout from '../components/layout/MainLayout'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import Avatar from '../components/common/Avatar'
import { User, Shield, Bell, Lock, Moon, Sun, Eye, Globe, LogOut } from 'lucide-react'

const settingsNav = [
  { id: 'general', label: 'General', icon: User },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'privacy', label: 'Privacy', icon: Lock },
  { id: 'preferences', label: 'Preferences', icon: Eye },
  { id: 'language', label: 'Language', icon: Globe },
]

export default function Settings() {
  const { user, logout } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const [activeSection, setActiveSection] = useState('general')

  return (
    <MainLayout>
      <div className="max-w-[900px] mx-auto">
        <h1 className="text-2xl font-bold mb-4">Settings</h1>

        <div className="flex gap-4">
          {/* Sidebar */}
          <div className="w-[240px] flex-shrink-0 hidden md:block">
            <Card className="overflow-hidden">
              <div className="p-3 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <Avatar src={user?.avatar} name={`${user?.firstName} ${user?.lastName}`} size="md" />
                  <div>
                    <p className="font-semibold text-sm">{user?.firstName} {user?.lastName}</p>
                    <p className="text-xs text-gray-500">See your profile</p>
                  </div>
                </div>
              </div>
              <div className="p-2">
                {settingsNav.map(item => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveSection(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${activeSection === item.id ? 'bg-blue-50 text-blue-600 font-semibold' : 'hover:bg-gray-50 text-gray-700'}`}
                    >
                      <Icon size={18} />
                      {item.label}
                    </button>
                  )
                })}
                <hr className="my-2" />
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-500 hover:bg-red-50 transition-colors"
                >
                  <LogOut size={18} />
                  Log Out
                </button>
              </div>
            </Card>
          </div>

          {/* Content */}
          <div className="flex-1">
            <Card className="p-6">
              {activeSection === 'general' && (
                <div>
                  <h2 className="text-xl font-bold mb-4">General</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                      <input
                        type="text"
                        className="w-full px-4 py-2.5 bg-gray-100 border border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        defaultValue={user?.firstName}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                      <input
                        type="text"
                        className="w-full px-4 py-2.5 bg-gray-100 border border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        defaultValue={user?.lastName}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                      <textarea
                        className="w-full px-4 py-2.5 bg-gray-100 border border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                        rows={3}
                        defaultValue={user?.bio}
                      />
                    </div>
                    <Button>Save Changes</Button>
                  </div>
                </div>
              )}

              {activeSection === 'preferences' && (
                <div>
                  <h2 className="text-xl font-bold mb-4">Preferences</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between py-3">
                      <div>
                        <p className="font-semibold text-sm">Theme</p>
                        <p className="text-xs text-gray-500">Switch between light and dark mode</p>
                      </div>
                      <button
                        onClick={toggleTheme}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-sm font-semibold hover:bg-gray-200"
                      >
                        {isDark ? <Sun size={16} /> : <Moon size={16} />}
                        {isDark ? 'Light Mode' : 'Dark Mode'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {(activeSection === 'security' || activeSection === 'notifications' || activeSection === 'privacy' || activeSection === 'language') && (
                <div className="text-center py-12 text-gray-500">
                  <p className="text-lg font-semibold">Coming Soon</p>
                  <p className="text-sm mt-1">This section is under development</p>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
