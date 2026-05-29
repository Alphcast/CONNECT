import { Link } from 'react-router-dom'
import { Gift, Users, ThumbsUp } from 'lucide-react'
import { getTodayBirthdays, getUpcomingBirthdays } from '../../data/mockData'
import { friendSuggestions } from '../../data/mockData'
import { groups } from '../../data/mockData'
import Avatar from '../common/Avatar'
import { formatCount } from '../../utils/formatters'

export default function FeedSidebar() {
  const birthdays = [...getTodayBirthdays(), ...getUpcomingBirthdays()]
  const suggestedFriends = friendSuggestions.slice(0, 3)
  const suggestedGroups = groups.filter(g => !g.isJoined).slice(0, 3)

  return (
    <div className="space-y-4">
      {/* Birthdays */}
      {birthdays.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h3 className="text-gray-500 font-semibold text-xs uppercase mb-3">Birthdays</h3>
          <div className="space-y-2">
            {birthdays.map(b => (
              <div key={b.id} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <Gift size={16} className="text-gray-500" />
                </div>
                <p className="text-sm">
                  <span className="font-semibold">{b.name}</span>'s birthday is {b.date === '2026-05-28' ? 'today' : `on ${new Date(b.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}`}.
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Friend Suggestions */}
      {suggestedFriends.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-500 font-semibold text-xs uppercase">People You May Know</h3>
            <Link to="/friends" className="text-blue-600 text-xs font-semibold hover:underline">See all</Link>
          </div>
          <div className="space-y-3">
            {suggestedFriends.map(f => (
              <div key={f.id} className="flex items-center gap-3">
                <Avatar src={f.avatar} name={f.name} size="md" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{f.name}</p>
                  <p className="text-xs text-gray-500">{f.mutualFriends} mutual friends</p>
                </div>
                <button className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full hover:bg-blue-700">
                  Add
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Suggested Groups */}
      {suggestedGroups.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-500 font-semibold text-xs uppercase">Suggested Groups</h3>
            <Link to="/groups" className="text-blue-600 text-xs font-semibold hover:underline">See all</Link>
          </div>
          <div className="space-y-3">
            {suggestedGroups.map(g => (
              <div key={g.id} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{g.name}</p>
                  <p className="text-xs text-gray-500">{formatCount(g.memberCount)} members</p>
                </div>
                <Link
                  to={`/groups/${g.id}`}
                  className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full hover:bg-gray-200"
                >
                  View
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Liked Pages */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-gray-500 font-semibold text-xs uppercase">Your Pages</h3>
          <Link to="/pages" className="text-blue-600 text-xs font-semibold hover:underline">See all</Link>
        </div>
        <div className="space-y-2">
          {['TechCrunch', 'React Official', 'NASA', 'TypeScript'].map(name => (
            <div key={name} className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full" />
              <p className="text-sm font-semibold">{name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
