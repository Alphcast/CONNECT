import { useState } from 'react'
import { ThumbsUp, MessageCircle, Share2, Send } from 'lucide-react'
import type { ReactionType } from '../../types'
import { REACTION_ICONS, REACTION_COLORS, EMOJI_LIST } from '../../constants'
import { formatCount } from '../../utils/formatters'

interface PostActionsProps {
  likes: number
  commentsCount: number
  shares: number
  userReaction?: ReactionType
  topReactions: { type: ReactionType; count: number }[]
  onLike: (type: ReactionType) => void
  onComment: () => void
  onShare: () => void
}

export default function PostActions({
  likes,
  commentsCount,
  shares,
  userReaction,
  topReactions,
  onLike,
  onComment,
  onShare,
}: PostActionsProps) {
  const [showReactions, setShowReactions] = useState(false)

  const handleReactionSelect = (type: ReactionType) => {
    setShowReactions(false)
    onLike(type)
  }

  return (
    <div>
      {/* Stats */}
      <div className="flex items-center justify-between py-2 text-gray-500 text-sm">
        <div className="flex items-center gap-1">
          {topReactions.length > 0 && (
            <div className="flex -space-x-1 mr-2">
              {topReactions.slice(0, 3).map(r => (
                <span key={r.type} className="text-sm">{REACTION_ICONS[r.type]}</span>
              ))}
            </div>
          )}
          <span>{formatCount(likes)}</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={onComment} className="hover:underline">
            {formatCount(commentsCount)} comments
          </button>
          <button onClick={onShare} className="hover:underline">
            {formatCount(shares)} shares
          </button>
        </div>
      </div>

      <div className="border-t border-gray-200" />

      {/* Action buttons */}
      <div className="flex items-center justify-between py-1">
        <div
          className="relative flex-1"
          onMouseEnter={() => setShowReactions(true)}
          onMouseLeave={() => setShowReactions(false)}
        >
          <button
            className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg hover:bg-gray-100 text-sm font-semibold ${userReaction ? REACTION_COLORS[userReaction] : 'text-gray-500'}`}
            onClick={() => {
              if (userReaction) {
                onLike(userReaction)
              } else {
                handleReactionSelect('like')
              }
            }}
          >
            {userReaction ? (
              <span>{REACTION_ICONS[userReaction]}</span>
            ) : (
              <ThumbsUp size={18} />
            )}
            {userReaction ? capitalize(userReaction) : 'Like'}
          </button>

          {/* Reaction picker */}
          {showReactions && (
            <div className="absolute bottom-full left-0 mb-2 bg-white rounded-full shadow-lg border border-gray-100 px-2 py-1.5 flex items-center gap-1 z-10">
              {EMOJI_LIST.map(emoji => (
                <button
                  key={emoji}
                  className="w-9 h-9 flex items-center justify-center hover:scale-125 transition-transform text-xl"
                  onClick={() => {
                    const types: ReactionType[] = ['like', 'love', 'care', 'haha', 'wow', 'sad', 'angry']
                    handleReactionSelect(types[EMOJI_LIST.indexOf(emoji)])
                  }}
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg hover:bg-gray-100 text-sm font-semibold text-gray-500"
          onClick={onComment}
        >
          <MessageCircle size={18} />
          Comment
        </button>

        <button
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg hover:bg-gray-100 text-sm font-semibold text-gray-500"
          onClick={onShare}
        >
          <Share2 size={18} />
          Share
        </button>
      </div>
    </div>
  )
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
