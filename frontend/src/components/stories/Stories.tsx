import { useState } from 'react'
import { Plus } from 'lucide-react'
import { stories } from '../../data/mockData'
import { useAuth } from '../../context/AuthContext'
import Avatar from '../common/Avatar'
import Card from '../common/Card'
import StoryViewer from '../media/StoryViewer'

export default function Stories() {
  const { user } = useAuth()
  const [viewerIndex, setViewerIndex] = useState<number | null>(null)

  const handleCreateStory = () => {
    const event = new CustomEvent('openUploadModal', { detail: { mode: 'story' } })
    window.dispatchEvent(event)
  }

  return (
    <>
      <Card className="p-4 mb-4 overflow-hidden">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {/* Create Story */}
          <div className="flex-shrink-0 w-[112px] cursor-pointer" onClick={handleCreateStory}>
            <div className="rounded-xl overflow-hidden bg-gray-100">
              <div className="h-[150px] bg-gradient-to-br from-blue-400 to-purple-600 flex items-start justify-center pt-4">
                <Avatar src={user?.avatar} name={`${user?.firstName} ${user?.lastName}`} size="xl" />
              </div>
              <div className="bg-white relative px-2 pb-3 pt-4 text-center">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-blue-600 border-4 border-white rounded-full flex items-center justify-center">
                  <Plus size={16} className="text-white" />
                </div>
                <p className="text-xs font-semibold">Create Story</p>
              </div>
            </div>
          </div>

          {/* Stories */}
          {stories
            .filter(s => Date.now() - new Date(s.createdAt).getTime() < (s.expiresIn || 24) * 3600000)
            .map((story, index) => (
              <div
                key={story.id}
                className="flex-shrink-0 w-[112px] cursor-pointer"
                onClick={() => setViewerIndex(index)}
              >
                <div className="rounded-xl overflow-hidden h-[200px] bg-gradient-to-b from-gray-800 to-gray-900 relative group">
                  <div className="absolute top-3 left-3">
                    <Avatar src={story.userAvatar} name={story.userName} size="sm" isStory />
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white text-xs font-semibold leading-tight">{story.userName}</p>
                  </div>
                  {story.text && (
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <p className="text-white text-lg font-bold text-center leading-tight">{story.text}</p>
                    </div>
                  )}
                  {!story.viewed && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  )}
                </div>
              </div>
            ))}
        </div>
      </Card>

      {/* Story Viewer */}
      {viewerIndex !== null && (
        <StoryViewer
          stories={stories.filter(s => Date.now() - new Date(s.createdAt).getTime() < 86400000)}
          initialIndex={viewerIndex}
          onClose={() => setViewerIndex(null)}
        />
      )}
    </>
  )
}
