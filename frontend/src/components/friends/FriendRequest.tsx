import { useState } from 'react'
import { X } from 'lucide-react'
import type { FriendRequest as FriendRequestType } from '../../types'
import Avatar from '../common/Avatar'
import Button from '../common/Button'

interface FriendRequestProps {
  request: FriendRequestType
  onAccept: (id: string) => void
  onDecline: (id: string) => void
}

export default function FriendRequestItem({ request, onAccept, onDecline }: FriendRequestProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors">
      <Avatar src={request.userAvatar} name={request.userName} size="lg" />
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm truncate">{request.userName}</p>
        <p className="text-xs text-gray-500">{request.mutualFriends} mutual friends</p>
      </div>
      <div className="flex gap-2 flex-shrink-0">
        <Button size="sm" onClick={() => onAccept(request.id)}>
          Confirm
        </Button>
        <Button size="sm" variant="secondary" onClick={() => onDecline(request.id)}>
          Delete
        </Button>
      </div>
    </div>
  )
}
