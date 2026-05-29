import { useState, useEffect, useCallback } from 'react'
import { X, ChevronLeft, ChevronRight, Pause, Play, Clock, Volume2, VolumeX } from 'lucide-react'
import type { Story } from '../../types'
import { useAuth } from '../../context/AuthContext'
import Avatar from '../common/Avatar'
import { formatTimeAgo } from '../../utils/formatters'

interface StoryViewerProps {
  stories: Story[]
  initialIndex: number
  onClose: () => void
}

export default function StoryViewer({ stories, initialIndex, onClose }: StoryViewerProps) {
  const { user } = useAuth()
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [progress, setProgress] = useState(0)
  const [paused, setPaused] = useState(false)
  const [muted, setMuted] = useState(true)
  const [showUI, setShowUI] = useState(true)
  const story = stories[currentIndex]

  const DURATION = 5000
  const uiTimer = useCallback(() => {
    if (!paused) {
      const timer = setTimeout(() => setShowUI(false), 3000)
      return () => clearTimeout(timer)
    }
  }, [paused])

  useEffect(() => {
    setShowUI(true)
    uiTimer()
  }, [currentIndex, uiTimer])

  useEffect(() => {
    if (!story) return
    let startTime = Date.now()
    let animationId: number

    const expiresInMs = (story.expiresIn || 24) * 3600000
    const isExpired = Date.now() - new Date(story.createdAt).getTime() > expiresInMs
    if (isExpired) return

    const animate = () => {
      if (paused) {
        startTime = Date.now() - (progress / 100) * DURATION
        animationId = requestAnimationFrame(animate)
        return
      }
      const elapsed = Date.now() - startTime
      const pct = Math.min((elapsed / DURATION) * 100, 100)
      setProgress(pct)
      if (pct < 100) {
        animationId = requestAnimationFrame(animate)
      } else {
        goNext()
      }
    }
    animationId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationId)
  }, [currentIndex, paused])

  const goNext = () => {
    if (currentIndex < stories.length - 1) {
      setProgress(0)
      setCurrentIndex(i => i + 1)
    } else {
      onClose()
    }
  }

  const goPrev = () => {
    if (currentIndex > 0) {
      setProgress(0)
      setCurrentIndex(i => i - 1)
    }
  }

  const togglePause = () => setPaused(p => !p)

  if (!story) return null

  const storyTime = new Date(story.createdAt).getTime()
  const now = Date.now()
  const expiresInMs = (story.expiresIn || 24) * 3600000
  const hoursLeft = Math.max(0, Math.floor((expiresInMs - (now - storyTime)) / 3600000))
  const isExpired = now - storyTime > expiresInMs

  const gradientColors = [
    'from-pink-500 to-orange-500',
    'from-purple-600 to-pink-500',
    'from-blue-600 to-teal-400',
    'from-green-500 to-emerald-700',
    'from-indigo-600 to-purple-600',
  ]
  const bgGradient = gradientColors[currentIndex % gradientColors.length]

  return (
    <div
      className="fixed inset-0 z-[60] bg-black"
      onMouseEnter={() => setShowUI(true)}
      onMouseMove={() => setShowUI(true)}
      onClick={togglePause}
    >
      {/* Close button */}
      <button
        onClick={(e) => { e.stopPropagation(); onClose() }}
        className={`absolute top-4 right-4 z-10 p-2 rounded-full bg-black/40 hover:bg-black/60 transition-all text-white ${showUI ? 'opacity-100' : 'opacity-0'}`}
      >
        <X size={24} />
      </button>

      {/* Volume toggle */}
      <button
        onClick={(e) => { e.stopPropagation(); setMuted(m => !m) }}
        className={`absolute top-4 right-16 z-10 p-2 rounded-full bg-black/40 hover:bg-black/60 transition-all text-white ${showUI ? 'opacity-100' : 'opacity-0'}`}
      >
        {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

      {/* Progress bars */}
      <div className={`absolute top-0 left-0 right-0 z-10 flex gap-1 p-2 pt-3 ${showUI ? 'opacity-100' : 'opacity-0'} transition-opacity`}>
        {stories.map((s, i) => (
          <div key={s.id} className="flex-1 h-0.5 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-100"
              style={{
                width: i < currentIndex ? '100%' : i === currentIndex ? `${progress}%` : '0%',
              }}
            />
          </div>
        ))}
      </div>

      {/* Story content */}
      <div className="h-full flex items-center justify-center">
        <div className={`w-full h-full max-w-[420px] mx-auto relative bg-gradient-to-b ${bgGradient} flex items-center justify-center`}>
          {isExpired ? (
            <div className="text-center text-white/70">
              <Clock size={48} className="mx-auto mb-3 opacity-50" />
              <p className="text-lg font-semibold">Story Expired</p>
              <p className="text-sm text-white/50 mt-1">Posted over {story.expiresIn || 24} hours ago</p>
            </div>
          ) : (
            <div className="text-center text-white p-8">
              {story.mediaUrl ? (
                story.type === 'video' ? (
                  <video src={story.mediaUrl} className="w-full h-full object-cover" autoPlay muted={muted} playsInline />
                ) : (
                  <img src={story.mediaUrl} alt="" className="w-full h-full object-cover" />
                )
              ) : (
                <div className="flex flex-col items-center">
                  <Avatar src={story.userAvatar} name={story.userName} size="xl" />
                  <p className="text-2xl font-bold mt-4">{story.text || `${story.userName}'s Story`}</p>
                  <p className="text-sm text-white/70 mt-1">{formatTimeAgo(story.createdAt)}</p>
                  <div className="flex items-center gap-1.5 mt-4 text-xs text-white/50">
                    <Clock size={12} />
                    <span>{hoursLeft}h remaining</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Top info bar */}
      <div className={`absolute top-8 left-0 right-0 z-10 flex items-center gap-3 px-4 ${showUI ? 'opacity-100' : 'opacity-0'} transition-opacity`}>
        <Avatar src={story.userAvatar} name={story.userName} size="sm" />
        <div>
          <p className="text-white text-sm font-semibold">{story.userName}</p>
          <p className="text-white/60 text-xs">{formatTimeAgo(story.createdAt)}</p>
        </div>
      </div>

      {/* Navigation arrows */}
      {showUI && (
        <>
          {currentIndex > 0 && (
            <button
              onClick={(e) => { e.stopPropagation(); goPrev() }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white"
            >
              <ChevronLeft size={28} />
            </button>
          )}
          {currentIndex < stories.length - 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); goNext() }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white"
            >
              <ChevronRight size={28} />
            </button>
          )}
        </>
      )}

      {/* Reply input */}
      <div className={`absolute bottom-4 left-4 right-4 z-10 ${showUI ? 'opacity-100' : 'opacity-0'} transition-opacity`}>
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Send message..."
            className="flex-1 bg-black/40 text-white placeholder-white/50 rounded-full py-2.5 px-4 text-sm border border-white/20 focus:border-white/40"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={(e) => { e.stopPropagation(); togglePause() }}
            className="p-2.5 rounded-full bg-black/40 hover:bg-black/60 text-white"
          >
            {paused ? <Play size={18} /> : <Pause size={18} />}
          </button>
        </div>
      </div>
    </div>
  )
}
