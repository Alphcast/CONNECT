import { Gift } from 'lucide-react'
import Avatar from '../common/Avatar'
import { getTodayBirthdays, getUpcomingBirthdays } from '../../data/mockData'

export default function Birthdays() {
  const today = getTodayBirthdays()
  const upcoming = getUpcomingBirthdays()

  if (today.length === 0 && upcoming.length === 0) return null

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
      <h3 className="text-gray-500 font-semibold text-xs uppercase mb-3">Birthdays</h3>

      {today.length > 0 && (
        <div className="space-y-2 mb-3">
          {today.map(b => (
            <div key={b.id} className="flex items-center gap-3">
              <Avatar src={b.avatar} name={b.name} size="sm" />
              <p className="text-sm">
                <span className="font-semibold">{b.name}</span>'s birthday is today.
              </p>
              <span className="text-xl ml-auto">🎂</span>
            </div>
          ))}
        </div>
      )}

      {upcoming.length > 0 && (
        <>
          <h4 className="text-xs text-gray-400 font-semibold mb-2">Upcoming</h4>
          <div className="space-y-2">
            {upcoming.map(b => (
              <div key={b.id} className="flex items-center gap-3">
                <Avatar src={b.avatar} name={b.name} size="sm" />
                <p className="text-sm">
                  <span className="font-semibold">{b.name}</span>'s birthday is on {new Date(b.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
