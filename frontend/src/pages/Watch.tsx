import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import LiveSection from '../components/watch/LiveSection'
import VideoCard from '../components/watch/VideoCard'
import Card from '../components/common/Card'
import { Play, ThumbsUp, MessageCircle, Eye } from 'lucide-react'
import { watchVideos, liveStreams } from '../data/mockData'

const categories = ['All', 'Live', 'Music', 'Sports', 'Gaming', 'Education', 'Technology', 'Entertainment', 'News', 'Science']

export default function WatchPage() {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState('Technology')

  const filtered = watchVideos.filter(v => {
    if (activeCategory === 'All') return true
    if (activeCategory === 'Live') return v.isLive
    return v.category === activeCategory
  })

  const featured = watchVideos.find(v => v.category === 'Technology' && !v.isLive)

  return (
    <MainLayout>
      <div className="max-w-[960px] mx-auto">
        {/* Categories */}
        <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap ${activeCategory === cat ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Live Section */}
        {activeCategory === 'All' || activeCategory === 'Live' ? (
          <LiveSection streams={liveStreams} onWatch={(id) => {
            const video = liveStreams.find(s => s.id === id)
            const match = watchVideos.find(v => v.title.includes(video?.title.split(' ')[0] || ''))
            if (match) navigate(`/watch/${match.id}`)
          }} />
        ) : null}

        {/* Featured Video */}
        {featured && (activeCategory === 'All' || activeCategory === 'Technology') && (
          <Card className="mb-6 overflow-hidden cursor-pointer" onClick={() => navigate(`/watch/${featured.id}`)}>
            <div className="aspect-video bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
              <div className="text-center text-white">
                <Play size={48} className="mx-auto mb-2 fill-white" />
                <p className="text-xl font-bold">{featured.title}</p>
                <p className="text-sm opacity-80 mt-1">{featured.channelName}</p>
              </div>
            </div>
            <div className="p-4">
              <h2 className="text-lg font-bold">{featured.title}</h2>
              <p className="text-sm text-gray-500 mt-1">{featured.channelName} · {featured.views.toLocaleString()} views</p>
              <p className="text-sm text-gray-600 mt-2 line-clamp-2">{featured.description}</p>
              <div className="flex items-center gap-4 mt-3 text-gray-500 text-sm">
                <button className="flex items-center gap-1 hover:text-gray-700"><ThumbsUp size={16} /> {featured.likes.toLocaleString()}</button>
                <button className="flex items-center gap-1 hover:text-gray-700"><MessageCircle size={16} /> {featured.comments}</button>
              </div>
            </div>
          </Card>
        )}

        {/* Video Grid */}
        <h3 className="text-lg font-bold mb-3">
          {activeCategory === 'All' ? 'Recommended Videos' : activeCategory}
        </h3>
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <Play size={48} className="mx-auto mb-3 text-gray-300" />
            <p>No videos found in this category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(video => (
              <VideoCard key={video.id} video={video} onClick={(id) => navigate(`/watch/${id}`)} />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  )
}
