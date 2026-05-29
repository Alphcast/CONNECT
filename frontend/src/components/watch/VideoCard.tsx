import { Play, Eye } from 'lucide-react'
import type { WatchVideo } from '../../types'
import { formatCount, formatTimeAgo } from '../../utils/formatters'

interface VideoCardProps {
  video: WatchVideo
  onClick: (id: string) => void
}

export default function VideoCard({ video, onClick }: VideoCardProps) {
  return (
    <div className="cursor-pointer group" onClick={() => onClick(video.id)}>
      <div className="relative aspect-video bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
          <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center">
            <Play size={24} className="text-gray-800 ml-0.5" />
          </div>
        </div>
        {video.isLive && (
          <div className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" /> LIVE
          </div>
        )}
        <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded font-semibold">
          {video.duration}
        </span>
      </div>
      <div className="flex gap-2 mt-2">
        <div className="w-8 h-8 bg-gray-300 rounded-full flex-shrink-0" />
        <div className="min-w-0">
          <p className="text-sm font-semibold leading-tight line-clamp-2">{video.title}</p>
          <p className="text-xs text-gray-500 mt-0.5">{video.channelName}</p>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Eye size={12} />
            <span>{formatCount(video.views)} views</span>
            <span>· {formatTimeAgo(video.createdAt)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
