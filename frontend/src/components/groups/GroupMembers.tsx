import Avatar from '../common/Avatar'
import { Shield, ShieldCheck } from 'lucide-react'

interface Member {
  id: string
  name: string
  avatar: string
  role: 'admin' | 'moderator' | 'member'
}

interface GroupMembersProps {
  members: Member[]
}

export default function GroupMembers({ members }: GroupMembersProps) {
  const roleIcon = (role: string) => {
    switch (role) {
      case 'admin': return <ShieldCheck size={14} className="text-yellow-500" />
      case 'moderator': return <Shield size={14} className="text-blue-500" />
      default: return null
    }
  }

  return (
    <div className="space-y-1">
      {members.map(member => (
        <div key={member.id} className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg cursor-pointer">
          <Avatar src={member.avatar} name={member.name} size="sm" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">{member.name}</p>
          </div>
          {roleIcon(member.role)}
        </div>
      ))}
    </div>
  )
}
