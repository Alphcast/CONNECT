import { MapPin, Briefcase, GraduationCap, Heart, Calendar, Users } from 'lucide-react'
import type { User } from '../../types'
import Card from '../common/Card'
import { formatFullDate } from '../../utils/formatters'

interface ProfileInfoProps {
  user: User
}

export default function ProfileInfo({ user }: ProfileInfoProps) {
  const infoItems = [
    { icon: MapPin, label: user.location, show: !!user.location },
    { icon: Briefcase, label: user.workplace, show: !!user.workplace },
    { icon: GraduationCap, label: user.education, show: !!user.education },
    { icon: Heart, label: user.relationshipStatus, show: !!user.relationshipStatus },
    { icon: Calendar, label: `Born ${formatFullDate(user.birthday)}`, show: !!user.birthday },
    { icon: Users, label: `Joined ${formatFullDate(user.joinedDate)}`, show: !!user.joinedDate },
  ].filter(item => item.show)

  return (
    <Card className="p-4">
      <h2 className="text-lg font-bold mb-3">About</h2>
      <div className="space-y-3">
        {infoItems.map((item, i) => {
          const Icon = item.icon
          return (
            <div key={i} className="flex items-center gap-3">
              <Icon size={18} className="text-gray-400 flex-shrink-0" />
              <span className="text-sm text-gray-700">{item.label}</span>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
