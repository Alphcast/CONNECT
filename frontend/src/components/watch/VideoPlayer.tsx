import { Play, Pause, Volume2, Maximize } from 'lucide-react'

interface VideoPlayerProps {
  title: string
  channelName: string
  isLive?: boolean
  liveViewers?: number
}

export default function VideoPlayer({ title, channelName, isLive, liveViewers }: VideoPlayerProps) {
  return (
    <div className="relative bg-black rounded-xl overflow-hidden aspect-video group">
      {/* Video placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-black/60 rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-black/80 transition-colors group-hover:scale-110 transition-transform">
            <Play size={36} className="text-white ml-1" />
          </div>
          <p className="text-white text-lg font-semibold">{title}</p>
          <p className="text-gray-400 text-sm mt-1">{channelName}</p>
        </div>
      </div>

      {/* Live badge */}
      {isLive && (
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" /> LIVE
          </span>
          {liveViewers && (
            <span className="bg-black/60 text-white text-xs px-2 py-0.5 rounded">
              {liveViewers.toLocaleString()} watching
            </span>
          )}
        </div>
      )}

      {/* Controls overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="text-white hover:text-gray-300"><Pause size={20} /></button>
            <div className="w-32 h-1 bg-gray-600 rounded-full relative cursor-pointer">
              <div className="absolute left-0 top-0 h-full w-1/3 bg-white rounded-full" />
            </div>
            <span className="text-white text-xs">12:30 / 42:15</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-white hover:text-gray-300"><Volume2 size={18} /></button>
            <button className="text-white hover:text-gray-300"><Maximize size={18} /></button>
          </div>
        </div>
      </div>
    </div>
  )
}
