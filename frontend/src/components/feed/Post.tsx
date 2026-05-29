import { useState } from 'react'
import { MoreHorizontal, Globe, Users, Lock, Send } from 'lucide-react'
import type { Post as PostType, ReactionType, Comment } from '../../types'
import Avatar from '../common/Avatar'
import PostActions from './PostActions'
import { formatTimeAgo } from '../../utils/formatters'
import { formatCount } from '../../utils/formatters'
import { useAuth } from '../../context/AuthContext'

interface PostProps {
  post: PostType
  onDelete?: (id: string) => void
}

const privacyIcons = {
  public: Globe,
  friends: Users,
  onlyme: Lock,
}

export default function Post({ post, onDelete }: PostProps) {
  const { user } = useAuth()
  const [showComments, setShowComments] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [likes, setLikes] = useState(post.likes)
  const [userReaction, setUserReaction] = useState<ReactionType | undefined>(post.userReaction)
  const [comments, setComments] = useState(post.comments)
  const [reactions, setReactions] = useState(post.topReactions)
  const PrivacyIcon = privacyIcons[post.privacy]

  const handleLike = (type: ReactionType) => {
    if (userReaction === type) {
      setUserReaction(undefined)
      setLikes(prev => prev - 1)
      setReactions(prev => {
        const updated = prev.map(r => r.type === type ? { ...r, count: r.count - 1 } : r)
        return updated.filter(r => r.count > 0)
      })
    } else {
      if (userReaction) {
        setLikes(prev => prev - 1)
      }
      setUserReaction(type)
      setLikes(prev => prev + 1)
      setReactions(prev => {
        const existing = prev.find(r => r.type === type)
        if (existing) {
          return prev.map(r => r.type === type ? { ...r, count: r.count + 1 } : r)
        }
        return [...prev, { type, count: 1 }]
      })
    }
  }

  const handleAddComment = () => {
    if (!commentText.trim()) return
    const newComment: Comment = {
      id: `comment_${Date.now()}`,
      postId: post.id,
      userId: user!.id,
      userName: `${user!.firstName} ${user!.lastName}`,
      userAvatar: user!.avatar,
      text: commentText.trim(),
      createdAt: new Date().toISOString(),
      likes: 0,
    }
    setComments(prev => [...prev, newComment])
    setCommentText('')
  }

  return (
    <div className="bg-white rounded-xl shadow-sm mb-4">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-3 pb-2">
        <div className="flex items-center gap-3">
          <Avatar src={post.userAvatar} name={post.userName} size="md" />
          <div>
            <p className="font-semibold text-sm hover:underline cursor-pointer">{post.userName}</p>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <span>{formatTimeAgo(post.createdAt)}</span>
              <span> · </span>
              <PrivacyIcon size={12} />
            </div>
          </div>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-full">
          <MoreHorizontal size={18} className="text-gray-500" />
        </button>
      </div>

      {/* Content */}
      <div className="px-4 pb-3">
        <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{post.content}</p>
      </div>

      {/* Media placeholder */}
      {post.media && post.media.length > 0 && (
        <div className={`grid ${post.media.length === 1 ? 'grid-cols-1' : 'grid-cols-2'} gap-0.5 bg-gray-100`}>
          {post.media.map(media => (
            <div key={media.id} className="bg-gray-200 flex items-center justify-center" style={{ aspectRatio: '16/9' }}>
              {media.type === 'image' ? (
                <img src={media.url} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="flex items-center gap-2 text-gray-500">
                  <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                  Video
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Post placeholder for media-like appearance */}
      {(post.content.includes('Sunset') || post.content.includes('Mount')) && (
        <div className="bg-gradient-to-r from-orange-400 via-red-400 to-purple-500 h-64 flex items-center justify-center">
          <div className="text-center text-white">
            <svg className="w-16 h-16 mx-auto mb-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
            <p className="text-lg font-semibold">🌅 Mountain Sunset View</p>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="px-4 pb-1">
        <PostActions
          likes={likes}
          commentsCount={comments.length}
          shares={post.shares}
          userReaction={userReaction}
          topReactions={reactions}
          onLike={handleLike}
          onComment={() => setShowComments(!showComments)}
          onShare={() => {}}
        />
      </div>

      {/* Comments */}
      {showComments && (
        <div className="px-4 pb-3 pt-1 border-t border-gray-100">
          <div className="space-y-3 mb-3">
            {comments.map(comment => (
              <div key={comment.id} className="flex gap-2">
                <Avatar src={comment.userAvatar} name={comment.userName} size="sm" />
                <div className="flex-1">
                  <div className="bg-gray-100 rounded-xl px-3 py-2">
                    <p className="font-semibold text-xs hover:underline cursor-pointer">{comment.userName}</p>
                    <p className="text-sm">{comment.text}</p>
                  </div>
                  <div className="flex items-center gap-3 ml-2 mt-0.5">
                    <button className="text-xs font-semibold text-gray-500 hover:underline">Like</button>
                    <button className="text-xs font-semibold text-gray-500 hover:underline">Reply</button>
                    <span className="text-xs text-gray-400">{formatTimeAgo(comment.createdAt)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add comment */}
          <div className="flex items-center gap-2">
            <Avatar src={user?.avatar} name={`${user?.firstName} ${user?.lastName}`} size="sm" />
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Write a comment..."
                className="w-full bg-gray-100 rounded-full py-1.5 px-3 pr-10 text-sm"
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAddComment()}
              />
              <button
                className="absolute right-2 top-1/2 -translate-y-1/2 text-blue-500 disabled:text-gray-300"
                disabled={!commentText.trim()}
                onClick={handleAddComment}
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
