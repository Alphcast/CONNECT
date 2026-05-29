import { useAuth } from '../../context/AuthContext'
import { formatTimeAgo } from '../../utils/formatters'
import type { Message as MessageType } from '../../types'

interface MessageProps {
  message: MessageType
}

export default function Message({ message }: MessageProps) {
  const { user } = useAuth()
  const isOwn = message.senderId === user?.id

  return (
    <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'} mb-1`}>
      <div
        className={`max-w-[70%] px-3 py-2 rounded-2xl text-sm leading-relaxed ${
          isOwn
            ? 'bg-blue-600 text-white rounded-br-md'
            : 'bg-gray-100 text-gray-800 rounded-bl-md'
        }`}
      >
        <p>{message.text}</p>
        <p className={`text-[10px] mt-0.5 ${isOwn ? 'text-blue-200' : 'text-gray-400'}`}>
          {formatTimeAgo(message.createdAt)}
          {isOwn && ' · ✓✓'}
        </p>
      </div>
    </div>
  )
}
