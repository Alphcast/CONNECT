import { useAuth } from '../../context/AuthContext'
import Avatar from '../common/Avatar'
import { users } from '../../data/mockData'

const friends = users.filter(u => u.id !== 'user_1').slice(0, 5)

const contactsList = [
  ...friends.map(u => ({
    id: u.id,
    name: `${u.firstName} ${u.lastName}`,
    avatar: u.avatar,
    isOnline: Math.random() > 0.5,
  })),
  { id: 'group_1', name: 'Tech Innovators Group', avatar: '', isOnline: false, isGroup: true },
]

export default function RightSidebar() {
  const { user } = useAuth()

  return (
    <aside className="fixed right-0 top-14 bottom-0 w-[280px] overflow-y-auto hidden xl:block bg-white p-2 z-30">
      {/* Sponsored */}
      <div className="px-3 mb-3">
        <h3 className="text-gray-500 font-semibold text-xs uppercase mb-3">Sponsored</h3>
        <div className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold leading-tight">Try the new React features</p>
            <p className="text-xs text-gray-500">react.dev</p>
          </div>
        </div>
        <div className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer mt-2">
          <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-teal-500 rounded-lg flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold leading-tight">Learn TypeScript today</p>
            <p className="text-xs text-gray-500">typescriptlang.org</p>
          </div>
        </div>
      </div>

      <hr className="mx-3 mb-3" />

      {/* Birthday */}
      <div className="px-3 mb-3">
        <div className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
          <span className="text-xl">🎂</span>
          <p className="text-sm">
            <span className="font-semibold">Rachel Green</span>'s birthday is today.
          </p>
        </div>
      </div>

      <hr className="mx-3 mb-3" />

      {/* Contacts */}
      <div className="px-3">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-gray-500 font-semibold text-sm">Contacts</h3>
          <div className="flex gap-2">
            <button className="p-1.5 hover:bg-gray-100 rounded-full">
              <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded-full">
              <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded-full">
              <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </button>
          </div>
        </div>

        <div className="space-y-1">
          {contactsList.map(contact => (
            <button
              key={contact.id}
              className="w-full flex items-center gap-3 px-2 py-1.5 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <div className="relative">
                {contact.isGroup ? (
                  <div className="w-8 h-8 bg-green-200 rounded-full flex items-center justify-center text-sm">
                    👥
                  </div>
                ) : (
                  <Avatar
                    src={contact.avatar}
                    name={contact.name}
                    size="sm"
                    isOnline={contact.isOnline}
                  />
                )}
              </div>
              <span className="text-sm font-medium">{contact.name}</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}
