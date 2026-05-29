import type { User } from '../../types'
import Avatar from '../common/Avatar'
import Card from '../common/Card'
import { formatCount } from '../../utils/formatters'

interface FriendListProps {
  friends: { id: string; name: string; avatar: string }[]
  totalFriends: number
}

export default function FriendList({ friends, totalFriends }: FriendListProps) {
  return (
    <Card className="p-4 mt-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-bold">Friends</h2>
        <button className="text-blue-600 text-sm font-semibold hover:underline">See all friends</button>
      </div>
      <p className="text-sm text-gray-500 mb-3">{formatCount(totalFriends)} friends</p>
      <div className="grid grid-cols-3 gap-2">
        {friends.slice(0, 9).map(friend => (
          <div key={friend.id} className="cursor-pointer group">
            <Avatar src={friend.avatar} name={friend.name} size="2xl" className="w-full aspect-square rounded-lg overflow-hidden" />
            <p className="text-xs font-semibold mt-1 group-hover:underline truncate">{friend.name}</p>
          </div>
        ))}
      </div>
    </Card>
  )
}
