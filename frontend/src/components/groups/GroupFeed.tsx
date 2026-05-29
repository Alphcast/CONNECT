import { useState } from 'react'
import { ThumbsUp, MessageCircle, Share2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import Avatar from '../common/Avatar'
import Card from '../common/Card'
import { formatTimeAgo, formatCount } from '../../utils/formatters'

interface GroupPostItem {
  id: string
  groupId: string
  userId: string
  userName: string
  userAvatar: string
  content: string
  createdAt: string
  likes: number
  comments: number
}

interface GroupFeedProps {
  posts: GroupPostItem[]
}

export default function GroupFeed({ posts }: GroupFeedProps) {
  const { user } = useAuth()
  const [newPost, setNewPost] = useState('')
  const [localPosts, setLocalPosts] = useState(posts)

  const handlePost = () => {
    if (!newPost.trim()) return
    const post: GroupPostItem = {
      id: `gp_${Date.now()}`,
      groupId: posts[0]?.groupId || '',
      userId: user!.id,
      userName: `${user!.firstName} ${user!.lastName}`,
      userAvatar: user!.avatar,
      content: newPost.trim(),
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
    }
    setLocalPosts(prev => [post, ...prev])
    setNewPost('')
  }

  return (
    <div className="space-y-4">
      <Card className="p-4">
        <div className="flex items-center gap-3">
          <Avatar src={user?.avatar} name={`${user?.firstName} ${user?.lastName}`} size="md" />
          <input
            type="text"
            placeholder="Write something to the group..."
            className="flex-1 bg-gray-100 rounded-full px-4 py-2.5 text-sm focus:bg-gray-50 focus:ring-1 focus:ring-blue-500"
            value={newPost}
            onChange={e => setNewPost(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handlePost()}
          />
        </div>
      </Card>

      {localPosts.map(post => (
        <Card key={post.id} className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <Avatar src={post.userAvatar} name={post.userName} size="md" />
            <div>
              <p className="font-semibold text-sm hover:underline cursor-pointer">{post.userName}</p>
              <p className="text-xs text-gray-500">{formatTimeAgo(post.createdAt)}</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed mb-3">{post.content}</p>
          <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
            <span>{formatCount(post.likes)} likes</span>
            <span className="mx-1">·</span>
            <span>{post.comments} comments</span>
          </div>
          <div className="border-t border-gray-200 pt-2 flex items-center justify-between">
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-gray-100 text-sm text-gray-500 font-semibold">
              <ThumbsUp size={16} /> Like
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-gray-100 text-sm text-gray-500 font-semibold">
              <MessageCircle size={16} /> Comment
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-gray-100 text-sm text-gray-500 font-semibold">
              <Share2 size={16} /> Share
            </button>
          </div>
        </Card>
      ))}
    </div>
  )
}
