import type { LiveStream } from '../../types/watch'
import { formatCount } from '../../utils/formatters'
import { Eye } from 'lucide-react'

interface LiveSectionProps {
  streams: LiveStream[]
  onWatch: (id: string) => void
}

export default function LiveSection({ streams, onWatch }: LiveSectionProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-red-600 rounded-full animate-pulse" />
          <h2 className="text-lg font-bold">Live Now</h2>
        </div>
        <button className="text-blue-600 text-sm font-semibold hover:underline">See all</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {streams.map(stream => (
          <div
            key={stream.id}
            className="cursor-pointer group"
            onClick={() => onWatch(stream.id)}
          >
            <div className="relative aspect-video bg-gradient-to-br from-red-900 to-gray-900 rounded-xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-gray-800 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </div>
              </div>
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" /> LIVE
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-white text-sm font-semibold leading-tight">{stream.title}</p>
                <div className="flex items-center gap-1 text-gray-300 text-xs mt-1">
                  <Eye size={12} />
                  <span>{formatCount(stream.viewerCount)} watching</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <div className="w-6 h-6 bg-gray-300 rounded-full" />
              <p className="text-xs text-gray-500">{stream.channelName}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
