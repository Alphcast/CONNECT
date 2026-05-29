import { useParams, useNavigate } from 'react-router-dom'
import { ThumbsUp, MessageCircle, Share2, Download, ChevronLeft } from 'lucide-react'
import MainLayout from '../components/layout/MainLayout'
import VideoPlayer from '../components/watch/VideoPlayer'
import VideoCard from '../components/watch/VideoCard'
import Avatar from '../components/common/Avatar'
import Button from '../components/common/Button'
import { watchVideos } from '../data/mockData'
import { formatCount, formatTimeAgo } from '../utils/formatters'

export default function WatchVideoDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const video = watchVideos.find(v => v.id === id)
  const related = watchVideos.filter(v => v.id !== id && v.category === video?.category).slice(0, 6)

  if (!video) {
    return (
      <MainLayout>
        <div className="text-center py-20">
          <p className="text-lg text-gray-500">Video not found</p>
          <button onClick={() => navigate('/watch')} className="text-blue-600 hover:underline mt-2">Back to Watch</button>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout showRightSidebar={false}>
      <div className="max-w-none -mx-4">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main content */}
          <div className="flex-1 min-w-0 max-w-full lg:max-w-[900px]">
            <button onClick={() => navigate('/watch')} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-3">
              <ChevronLeft size={18} /> Back to Watch
            </button>

            <VideoPlayer
              title={video.title}
              channelName={video.channelName}
              isLive={video.isLive}
              liveViewers={video.liveViewers}
            />

            <div className="mt-4 bg-white rounded-xl p-4 shadow-sm">
              <h1 className="text-lg font-bold">{video.title}</h1>
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <span>{formatCount(video.views)} views</span>
                  <span>· {formatTimeAgo(video.createdAt)}</span>
                  <span>· {video.category}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="flex items-center gap-1">
                    <button className="flex items-center gap-1 p-2 hover:bg-gray-100 rounded-lg text-gray-500 text-sm font-semibold">
                      <ThumbsUp size={18} /> {formatCount(video.likes)}
                    </button>
                    <div className="w-px h-6 bg-gray-200" />
                    <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500">
                      <ThumbsUp size={18} className="rotate-180" />
                    </button>
                  </div>
                  <button className="flex items-center gap-1 p-2 hover:bg-gray-100 rounded-lg text-gray-500 text-sm font-semibold">
                    <Share2 size={18} /> Share
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500">
                    <Download size={18} />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-4 p-3 bg-gray-50 rounded-lg">
                <Avatar src={video.channelAvatar} name={video.channelName} size="lg" />
                <div className="flex-1">
                  <p className="font-semibold text-sm hover:underline cursor-pointer">{video.channelName}</p>
                  <p className="text-xs text-gray-500">1.2M subscribers</p>
                </div>
                <Button variant="primary" size="md">Subscribe</Button>
              </div>

              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{video.description}</p>
              </div>

              <div className="mt-4">
                <h3 className="font-bold text-sm mb-3">{formatCount(video.comments)} Comments</h3>
                <div className="flex items-center gap-2 mb-4">
                  <Avatar src="" name="You" size="sm" />
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Related videos sidebar (desktop) */}
          <div className="w-[280px] xl:w-[350px] flex-shrink-0 hidden lg:block">
            <h3 className="font-bold text-sm mb-3">Related Videos</h3>
            <div className="space-y-4">
              {related.map(v => (
                <VideoCard key={v.id} video={v} onClick={(vidId) => navigate(`/watch/${vidId}`)} />
              ))}
            </div>
          </div>
        </div>

        {/* Related videos (mobile) */}
        {related.length > 0 && (
          <div className="mt-4 lg:hidden">
            <h3 className="font-bold text-sm mb-3">Related Videos</h3>
            <div className="grid grid-cols-2 gap-3">
              {related.slice(0, 4).map(v => (
                <VideoCard key={v.id} video={v} onClick={(vidId) => navigate(`/watch/${vidId}`)} />
              ))}
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  )
}
