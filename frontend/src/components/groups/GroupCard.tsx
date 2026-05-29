import type { Group } from '../../types'
import Avatar from '../common/Avatar'
import Button from '../common/Button'
import { formatCount } from '../../utils/formatters'
import { Users, Globe, Lock } from 'lucide-react'

interface GroupCardProps {
  group: Group
}

export default function GroupCard({ group }: GroupCardProps) {
  const privacyIcon = group.privacy === 'public' ? Globe : Lock

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
      <div className="h-32 bg-gradient-to-r from-blue-400 to-purple-500" />
      <div className="px-4 pb-4 -mt-8">
        <div className="border-4 border-white rounded-full inline-block">
          <Avatar src={group.avatar} name={group.name} size="lg" />
        </div>
        <h3 className="font-bold text-sm mt-2">{group.name}</h3>
        <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
          <privacyIcon size={12} />
          <span className="capitalize">{group.privacy}</span>
          <span> · </span>
          <Users size={12} />
          <span>{formatCount(group.memberCount)} members</span>
        </div>
        <p className="text-xs text-gray-500 mt-2 line-clamp-2">{group.description}</p>
        <Button
          variant={group.isJoined ? 'secondary' : 'primary'}
          fullWidth
          size="sm"
          className="mt-3"
        >
          {group.isJoined ? 'Joined' : 'Join Group'}
        </Button>
      </div>
    </div>
  )
}
