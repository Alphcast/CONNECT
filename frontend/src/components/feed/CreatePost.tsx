import { useState, useRef } from 'react'
import { Video, Image, Smile, Globe } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { users } from '../../data/mockData'
import Avatar from '../common/Avatar'
import Button from '../common/Button'
import Card from '../common/Card'

export default function CreatePost() {
  const { user } = useAuth()
  const [isExpanded, setIsExpanded] = useState(false)
  const [content, setContent] = useState('')
  const [privacy, setPrivacy] = useState<'public' | 'friends' | 'onlyme'>('public')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSubmit = () => {
    if (!content.trim()) return
    // In a real app, would call API to create post
    const post = {
      id: `post_${Date.now()}`,
      userId: user!.id,
      userName: `${user!.firstName} ${user!.lastName}`,
      userAvatar: user!.avatar,
      content: content.trim(),
      privacy,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: [],
      shares: 0,
      topReactions: [],
    }
    users.unshift(post as any)
    setContent('')
    setIsExpanded(false)
  }

  return (
    <Card className="p-4 mb-4">
      <div className="flex items-center gap-3">
        <Avatar
          src={user?.avatar}
          name={`${user?.firstName} ${user?.lastName}`}
          size="md"
        />
        <div
          className="flex-1 bg-gray-100 rounded-full px-4 py-2.5 text-gray-500 text-sm cursor-pointer hover:bg-gray-200 transition-colors"
          onClick={() => setIsExpanded(true)}
        >
          What's on your mind, {user?.firstName}?
        </div>
      </div>

      {isExpanded && (
        <div className="mt-3">
          <textarea
            ref={textareaRef}
            className="w-full border-none resize-none text-lg placeholder-gray-400 focus:outline-none min-h-[100px]"
            placeholder={`What's on your mind, ${user?.firstName}?`}
            value={content}
            onChange={e => setContent(e.target.value)}
            autoFocus
          />
          <div className="flex items-center justify-between pt-3 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-50 rounded-lg text-sm text-gray-500">
                <Image size={20} className="text-green-500" />
                Photo
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-50 rounded-lg text-sm text-gray-500">
                <Video size={20} className="text-blue-500" />
                Video
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-50 rounded-lg text-sm text-gray-500">
                <Smile size={20} className="text-yellow-500" />
                Feeling
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="flex items-center gap-1 px-2 py-1 hover:bg-gray-50 rounded-lg text-xs text-gray-500"
                onClick={() => {
                  const options: ('public' | 'friends' | 'onlyme')[] = ['public', 'friends', 'onlyme']
                  const idx = options.indexOf(privacy)
                  setPrivacy(options[(idx + 1) % options.length])
                }}
              >
                <Globe size={14} />
                {privacy}
              </button>
              <Button size="sm" onClick={handleSubmit} disabled={!content.trim()}>
                Post
              </Button>
            </div>
          </div>
        </div>
      )}

      {!isExpanded && (
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
          <button className="flex items-center justify-center gap-2 flex-1 py-2 hover:bg-gray-50 rounded-lg text-sm text-gray-500">
            <Video size={20} className="text-red-500" />
            Live video
          </button>
          <div className="w-px h-8 bg-gray-200" />
          <button className="flex items-center justify-center gap-2 flex-1 py-2 hover:bg-gray-50 rounded-lg text-sm text-gray-500">
            <Image size={20} className="text-green-500" />
            Photo/video
          </button>
          <div className="w-px h-8 bg-gray-200" />
          <button className="flex items-center justify-center gap-2 flex-1 py-2 hover:bg-gray-50 rounded-lg text-sm text-gray-500">
            <Smile size={20} className="text-yellow-500" />
            Feeling/activity
          </button>
        </div>
      )}
    </Card>
  )
}
