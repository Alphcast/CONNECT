import { ThumbsUp, MessageCircle, Share2 } from 'lucide-react'
import Card from '../common/Card'
import { formatTimeAgo, formatCount } from '../../utils/formatters'

interface PagePostItem {
  id: string
  pageId: string
  pageName: string
  pageAvatar: string
  content: string
  createdAt: string
  likes: number
  comments: number
  shares: number
}

interface PageFeedProps {
  posts: PagePostItem[]
}

export default function PageFeed({ posts }: PageFeedProps) {
  return (
    <div className="space-y-4">
      {posts.map(post => (
        <Card key={post.id} className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-200 rounded-full" />
            <div>
              <div className="flex items-center gap-1">
                <p className="font-semibold text-sm hover:underline cursor-pointer">{post.pageName}</p>
                <svg className="w-4 h-4 text-blue-600 fill-blue-600" viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              </div>
              <p className="text-xs text-gray-500">{formatTimeAgo(post.createdAt)}</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed mb-3">{post.content}</p>
          <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
            <span>{formatCount(post.likes)} likes</span>
            <span className="mx-1">·</span>
            <span>{post.comments} comments</span>
            <span className="mx-1">·</span>
            <span>{formatCount(post.shares)} shares</span>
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
