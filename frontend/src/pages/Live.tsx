import { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, MessageCircle, Share2, Gift, ChevronUp, ChevronDown, X, Send, Radio, Users, Globe, Camera, Monitor, Gamepad2, Music, Sparkles, Mic, MicOff, Video, VideoOff, Plus, LogIn, LogOut, UserPlus, Volume2, VolumeX } from 'lucide-react'
import Avatar from '../components/common/Avatar'
import { liveStreams, users, currentUser } from '../data/mockData'
import { useAuth } from '../context/AuthContext'
import type { LiveStream, LiveParticipant, User } from '../types'

const GIFT_OPTIONS = [
  { emoji: '🌹', cost: 1 },
  { emoji: '🎉', cost: 5 },
  { emoji: '🚀', cost: 10 },
  { emoji: '👑', cost: 20 },
  { emoji: '🏆', cost: 50 },
  { emoji: '💎', cost: 100 },
]

const viewerComments = [
  { user: 'Sarah J.', text: '🔥🔥🔥' },
  { user: 'Mike C.', text: 'Let\'s go!' },
  { user: 'Emily R.', text: 'Amazing live!' },
  { user: 'David K.', text: '👏👏👏' },
  { user: 'Jessica B.', text: 'So cool!' },
  { user: 'Tom W.', text: 'First time watching live!' },
]

const liveCategories = ['All', 'Music', 'Gaming', 'Sports', 'Talk', 'Art', 'Cooking', 'Tech']

const MAX_PARTICIPANTS = 10

// ============ FULL-SCREEN LIVE VIEWER ============
function LiveViewer({
  streamId,
  title,
  channelName,
  channelAvatar,
  initialViewers,
  onClose,
  viewerCount,
  setViewerCount,
  initialParticipants,
  myUser,
  onJoinStream,
  onLeaveStream,
  hasJoined,
}: {
  streamId: string
  title: string
  channelName: string
  channelAvatar: string
  initialViewers: number
  onClose: () => void
  viewerCount: number
  setViewerCount: (n: number) => void
  initialParticipants: LiveParticipant[]
  myUser: { id: string; name: string; avatar: string }
  onJoinStream: () => void
  onLeaveStream: () => void
  hasJoined: boolean
}) {
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([])
  const [showGifts, setShowGifts] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [comments, setComments] = useState<{ user: string; text: string }[]>([])
  const [participants, setParticipants] = useState<LiveParticipant[]>(initialParticipants)
  const [myMicOn, setMyMicOn] = useState(true)
  const [myVideoOn, setMyVideoOn] = useState(true)
  const [showInvitePanel, setShowInvitePanel] = useState(false)
  const [showParticipantsPanel, setShowParticipantsPanel] = useState(false)
  const heartIdRef = useRef(0)
  const isHost = hasJoined && myUser.id === participants.find(p => p.isHost)?.id

  useEffect(() => {
    const vi = setInterval(() => setViewerCount(prev => prev + Math.floor(Math.random() * 5)), 3000)
    const ci = setInterval(() => {
      const c = viewerComments[Math.floor(Math.random() * viewerComments.length)]
      setComments(prev => [...prev.slice(-19), { ...c, text: c.text + '🔥'.repeat(Math.floor(Math.random() * 3)) }])
    }, 2000)
    return () => { clearInterval(vi); clearInterval(ci) }
  }, [])

  useEffect(() => {
    setParticipants(initialParticipants)
  }, [initialParticipants, streamId])

  const handleTap = useCallback((e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    const id = ++heartIdRef.current
    setHearts(prev => [...prev, { id, x, y }])
    setTimeout(() => setHearts(prev => prev.filter(h => h.id !== id)), 1200)
  }, [])

  const sendComment = () => {
    if (!commentText.trim()) return
    setComments(prev => [...prev.slice(-19), { user: 'You', text: commentText.trim() }])
    setCommentText('')
  }

  const handleJoin = () => {
    if (participants.length >= MAX_PARTICIPANTS) return
    const newPart: LiveParticipant = {
      id: myUser.id,
      name: myUser.name,
      avatar: myUser.avatar,
      isHost: false,
      isMuted: !myMicOn,
      videoOn: myVideoOn,
    }
    setParticipants(prev => [...prev, newPart])
    onJoinStream()
  }

  const handleLeave = () => {
    setParticipants(prev => prev.filter(p => p.id !== myUser.id))
    onLeaveStream()
  }

  const toggleMute = () => {
    setMyMicOn(prev => !prev)
    setParticipants(prev => prev.map(p => p.id === myUser.id ? { ...p, isMuted: !p.isMuted } : p))
  }

  const toggleVideo = () => {
    setMyVideoOn(prev => !prev)
    setParticipants(prev => prev.map(p => p.id === myUser.id ? { ...p, videoOn: !p.videoOn } : p))
  }

  // Determine grid layout based on participant count
  const gridParticipants = participants
  const gridSize = gridParticipants.length
  const gridCols = gridSize === 1 ? 'grid-cols-1' : gridSize <= 4 ? 'grid-cols-2' : 'grid-cols-3'

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col">
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 pt-3 pb-2 bg-gradient-to-b from-black/60 to-transparent">
        <div className="flex items-center gap-2">
          <button onClick={onClose} className="text-white p-1"><X size={22} /></button>
          {participants.length > 1 && (
            <button onClick={() => setShowParticipantsPanel(p => !p)} className="flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-white text-xs font-semibold hover:bg-white/30">
              <Users size={14} />
              {participants.length}
            </button>
          )}
        </div>
        <div className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1.5">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <span className="text-white text-xs font-semibold">{viewerCount.toLocaleString()}</span>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex-1 relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black" />

        {/* Participants grid */}
        <div className={`relative w-full h-full grid ${gridCols} gap-0.5 p-0.5`} onClick={handleTap}>
          {gridParticipants.map((p, idx) => (
            <div key={p.id} className={`relative overflow-hidden flex items-center justify-center ${participants.length === 1 ? 'h-full' : ''}`}
              style={participants.length === 1 ? {} : { aspectRatio: gridSize >= 5 ? 'auto' : 'auto', minHeight: 0 }}>
              {/* Participant tile background */}
              <div className={`absolute inset-0 ${p.id === myUser.id && hasJoined ? 'border-2 border-green-500/60' : ''} rounded-sm`}>
                <div className={`w-full h-full ${p.videoOn ? 'bg-gradient-to-br from-gray-800 via-gray-850 to-gray-900' : 'bg-gradient-to-br from-gray-800 via-gray-850 to-gray-900'} flex items-center justify-center`}>
                  {!p.videoOn ? (
                    <div className="text-center">
                      <Avatar src={p.avatar} name={p.name} size={participants.length <= 2 ? 'xl' : participants.length <= 4 ? 'lg' : 'md'} />
                      {participants.length <= 2 && <p className="text-white/70 text-xs mt-2 font-semibold">{p.name}</p>}
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <Avatar src={p.avatar} name={p.name} size={participants.length <= 2 ? 'xl' : participants.length <= 4 ? 'lg' : 'md'} />
                        {participants.length <= 2 && <p className="text-white/70 text-xs mt-2 font-semibold">{p.name}</p>}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Participant overlay info */}
              <div className="absolute top-2 left-2 z-10 flex items-center gap-1">
                {p.isHost && <span className="bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5"><Radio size={8} /> Host</span>}
                {p.id === myUser.id && hasJoined && <span className="bg-green-500/80 text-white text-[8px] font-bold px-1.5 py-0.5 rounded">You</span>}
              </div>
              <div className="absolute bottom-2 left-2 z-10 flex items-center gap-1">
                {p.isMuted ? <MicOff size={12} className="text-red-400" /> : <Mic size={12} className="text-white/70" />}
                {!p.videoOn && <VideoOff size={12} className="text-red-400" />}
              </div>
              {participants.length > 2 && (
                <div className="absolute bottom-2 right-2 z-10">
                  <p className="text-white/50 text-[9px] font-medium truncate max-w-[80px]">{p.name.split(' ')[0]}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Floating hearts */}
        {hearts.map(heart => (
          <div key={heart.id} className="absolute pointer-events-none animate-float-heart" style={{ left: `${heart.x}%`, top: `${heart.y}%` }}>
            <Heart size={24 + Math.random() * 20} className="text-pink-400 fill-pink-400" style={{ filter: 'drop-shadow(0 0 4px rgba(236, 72, 153, 0.6))' }} />
          </div>
        ))}

        {/* Right side actions */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3">
          <div className="relative">
            <Avatar src={channelAvatar} name={channelName} size="md" />
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-red-500 text-white text-[8px] font-bold px-1 rounded whitespace-nowrap">LIVE</div>
          </div>
          <button onClick={(e) => { e.stopPropagation(); handleTap(e) }} className="flex flex-col items-center gap-0.5 text-white">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white/30"><Heart size={20} className="fill-white/30" /></div>
            <span className="text-[10px] font-semibold">{Math.floor(Math.random() * 5000 + 1000)}</span>
          </button>
          <button onClick={(e) => { e.stopPropagation(); document.getElementById('lv-comment')?.focus() }} className="flex flex-col items-center gap-0.5 text-white">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white/30"><MessageCircle size={20} /></div>
            <span className="text-[10px] font-semibold">{comments.length + Math.floor(Math.random() * 100 + 50)}</span>
          </button>
          <button onClick={(e) => { e.stopPropagation(); setShowGifts(true) }} className="flex flex-col items-center gap-0.5 text-white">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white/30"><Gift size={20} /></div>
            <span className="text-[10px] font-semibold">Gift</span>
          </button>
          <button onClick={(e) => { e.stopPropagation() }} className="flex flex-col items-center gap-0.5 text-white">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white/30"><Share2 size={20} /></div>
            <span className="text-[10px] font-semibold">Share</span>
          </button>
        </div>

        {/* Bottom overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10">
          <div className="flex items-center gap-3 mb-2">
            <Avatar src={channelAvatar} name={channelName} size="sm" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-white font-semibold text-sm truncate">{channelName}</p>
                <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shrink-0">LIVE</span>
              </div>
              <p className="text-white/70 text-xs truncate">{title}</p>
            </div>
            <button className="shrink-0 bg-red-500 text-white text-xs font-bold px-4 py-1.5 rounded-full hover:bg-red-600">Follow</button>
          </div>

          {/* Join/Leave buttons */}
          <div className="flex items-center gap-2 mb-2">
            {!hasJoined ? (
              <button onClick={(e) => { e.stopPropagation(); handleJoin() }}
                disabled={participants.length >= MAX_PARTICIPANTS}
                className="flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-bold px-4 py-1.5 rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                <LogIn size={14} />
                {participants.length >= MAX_PARTICIPANTS ? 'Full' : 'Join Live'}
              </button>
            ) : (
              <button onClick={(e) => { e.stopPropagation(); handleLeave() }}
                className="flex items-center gap-1.5 bg-red-500/80 hover:bg-red-600 text-white text-xs font-bold px-4 py-1.5 rounded-full transition-colors">
                <LogOut size={14} />
                Leave
              </button>
            )}
            {participants.length > 0 && (
              <span className="text-white/50 text-[10px]">{participants.length}/{MAX_PARTICIPANTS} joined</span>
            )}
          </div>

          {/* Participant controls (only if joined) */}
          {hasJoined && (
            <div className="flex items-center gap-2 mb-2">
              <button onClick={(e) => { e.stopPropagation(); toggleMute() }}
                className={`p-2 rounded-full transition-colors ${myMicOn ? 'bg-white/20 hover:bg-white/30' : 'bg-red-500/80 hover:bg-red-600'}`}>
                {myMicOn ? <Mic size={14} className="text-white" /> : <MicOff size={14} className="text-white" />}
              </button>
              <button onClick={(e) => { e.stopPropagation(); toggleVideo() }}
                className={`p-2 rounded-full transition-colors ${myVideoOn ? 'bg-white/20 hover:bg-white/30' : 'bg-red-500/80 hover:bg-red-600'}`}>
                {myVideoOn ? <Video size={14} className="text-white" /> : <VideoOff size={14} className="text-white" />}
              </button>
              {isHost && (
                <button onClick={(e) => { e.stopPropagation(); setShowInvitePanel(p => !p) }}
                  className="flex items-center gap-1 bg-white/20 hover:bg-white/30 rounded-full px-3 py-1.5 text-white text-xs font-semibold">
                  <UserPlus size={14} />
                  Invite
                </button>
              )}
            </div>
          )}

          {/* Comments */}
          <div className="space-y-1.5 max-h-[60px] overflow-hidden">
            {comments.slice(-2).map((c, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <span className="text-white/80 font-semibold text-xs">{c.user}</span>
                <span className="text-white text-xs truncate">{c.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Invite panel */}
        {showInvitePanel && (
          <div className="absolute bottom-24 left-4 right-4 z-30 bg-gray-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 max-w-xs">
            <div className="flex items-center justify-between mb-3">
              <p className="text-white font-semibold text-sm">Invite to Join Live</p>
              <button onClick={() => setShowInvitePanel(false)}><X size={16} className="text-white/60" /></button>
            </div>
            <p className="text-white/50 text-xs mb-3">Share this link with friends to invite them to join your live stream.</p>
            <div className="flex items-center gap-2 bg-white/10 rounded-xl p-3">
              <input type="text" readOnly value={`connect.app/live/join/${streamId}`}
                className="flex-1 bg-transparent text-white text-xs outline-none" />
              <button onClick={() => { navigator.clipboard?.writeText(`connect.app/live/join/${streamId}`) }}
                className="bg-pink-500 text-white text-xs font-bold px-3 py-1 rounded-lg hover:bg-pink-600">Copy</button>
            </div>
          </div>
        )}

        {/* Participants panel */}
        {showParticipantsPanel && (
          <div className="absolute top-16 left-4 z-30 bg-gray-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 min-w-[200px]">
            <div className="flex items-center justify-between mb-3">
              <p className="text-white font-semibold text-sm">Participants ({participants.length})</p>
              <button onClick={() => setShowParticipantsPanel(false)}><X size={16} className="text-white/60" /></button>
            </div>
            <div className="space-y-2 max-h-[200px] overflow-y-auto">
              {participants.map(p => (
                <div key={p.id} className="flex items-center gap-2">
                  <Avatar src={p.avatar} name={p.name} size="xs" />
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-xs font-semibold truncate">{p.name} {p.isHost ? '(Host)' : ''}</p>
                    <div className="flex items-center gap-1">
                      {p.isMuted ? <MicOff size={10} className="text-red-400" /> : <Mic size={10} className="text-green-400" />}
                      {p.videoOn ? <Video size={10} className="text-green-400" /> : <VideoOff size={10} className="text-red-400" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Comment input */}
      <div className="px-4 py-3 bg-black/80 backdrop-blur-sm border-t border-white/10">
        <div className="flex items-center gap-2">
          <input id="lv-comment" type="text" placeholder="Send a lovely message..."
            className="flex-1 bg-white/10 text-white placeholder-white/40 rounded-full py-2.5 px-4 text-sm border border-white/10 focus:border-pink-500/50 focus:outline-none"
            value={commentText} onChange={e => setCommentText(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendComment()} />
          <button onClick={sendComment} disabled={!commentText.trim()} className="w-9 h-9 bg-pink-500 rounded-full flex items-center justify-center hover:bg-pink-600 disabled:opacity-50">
            <Send size={15} className="text-white" />
          </button>
        </div>
      </div>

      {/* Gift panel */}
      {showGifts && (
        <div className="absolute bottom-20 left-0 right-0 z-30 bg-gray-900/95 backdrop-blur-xl border-t border-white/10 rounded-t-2xl px-4 pt-4 pb-6">
          <div className="flex items-center justify-between mb-4">
            <p className="text-white font-semibold">Send a Gift</p>
            <button onClick={() => setShowGifts(false)}><X size={18} className="text-white/60" /></button>
          </div>
          <div className="grid grid-cols-6 gap-3">
            {GIFT_OPTIONS.map(gift => (
              <button key={gift.emoji} onClick={() => setShowGifts(false)} className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-white/10">
                <span className="text-2xl">{gift.emoji}</span>
                <span className="text-white/60 text-[10px] font-semibold">{gift.cost}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @keyframes float-up { 0% { transform: translateY(0) scale(0); opacity: 0; } 20% { opacity: 1; } 80% { opacity: 0.5; } 100% { transform: translateY(-100vh) scale(1); opacity: 0; } }
        @keyframes float-heart { 0% { transform: translateY(0) scale(0.5); opacity: 1; } 100% { transform: translateY(-120px) scale(1.2); opacity: 0; } }
        .animate-float-up { animation: float-up linear infinite; }
        .animate-float-heart { animation: float-heart 1.2s ease-out forwards; }
      `}</style>
    </div>
  )
}

// ============ GO LIVE MODAL ============
function GoLiveModal({ onClose, onStart }: { onClose: () => void; onStart: (title: string, category: string) => void }) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Talk')

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70">
      <div className="bg-gray-900 rounded-2xl w-full max-w-md mx-4 overflow-hidden border border-white/10">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Radio size={18} className="text-red-500" />
            Go Live
          </h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-white/10"><X size={20} className="text-white/60" /></button>
        </div>
        <div className="p-5 space-y-4">
          <div className="aspect-video bg-gradient-to-br from-purple-900 via-violet-800 to-indigo-900 rounded-xl flex items-center justify-center relative overflow-hidden">
            <div className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              LIVE
            </div>
            <div className="text-center">
              <Camera size={36} className="text-white/30 mx-auto mb-2" />
              <p className="text-white/50 text-sm">Camera preview</p>
            </div>
          </div>

          <div>
            <label className="text-white/70 text-xs font-semibold mb-1.5 block">Stream Title</label>
            <input type="text" placeholder="What's your stream about?"
              className="w-full bg-white/10 text-white placeholder-white/30 rounded-xl py-2.5 px-4 text-sm border border-white/10 focus:border-pink-500/50 focus:outline-none"
              value={title} onChange={e => setTitle(e.target.value)} maxLength={60} />
            <p className="text-white/30 text-xs mt-1 text-right">{title.length}/60</p>
          </div>

          <div>
            <label className="text-white/70 text-xs font-semibold mb-1.5 block">Category</label>
            <div className="grid grid-cols-4 gap-2">
              {['Talk', 'Music', 'Gaming', 'Sports', 'Art', 'Cooking', 'Tech', 'Travel'].map(cat => (
                <button key={cat}
                  onClick={() => setCategory(cat)}
                  className={`py-2 rounded-lg text-xs font-semibold transition-all ${category === cat ? 'bg-pink-500 text-white' : 'bg-white/10 text-white/60 hover:bg-white/20'}`}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between bg-white/5 rounded-xl p-3">
            <div className="flex items-center gap-2">
              <Globe size={16} className="text-white/50" />
              <span className="text-white/70 text-sm">Visible to everyone</span>
            </div>
            <div className="w-10 h-5 bg-pink-500 rounded-full relative cursor-pointer">
              <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5" />
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white/5 rounded-xl p-3">
            <Users size={16} className="text-white/50" />
            <span className="text-white/70 text-sm">Up to 10 people can join</span>
          </div>

          <button
            onClick={() => onStart(title || `${currentUser.firstName}'s Live Stream`, category)}
            disabled={!title.trim()}
            className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 rounded-xl font-bold text-sm hover:from-red-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
            <Radio size={18} />
            Go Live
          </button>
        </div>
      </div>
    </div>
  )
}

// ============ INVITE TO JOIN MODAL ============
function InviteModal({ onClose, onInvite }: { onClose: () => void; onInvite: (userId: string) => void }) {
  const friends = users.filter(u => u.id !== currentUser.id && u.id !== 'user_1')
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70">
      <div className="bg-gray-900 rounded-2xl w-full max-w-sm mx-4 overflow-hidden border border-white/10">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <h2 className="text-lg font-bold text-white">Invite Friends</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-white/10"><X size={20} className="text-white/60" /></button>
        </div>
        <div className="p-4 space-y-2 max-h-[300px] overflow-y-auto">
          {friends.map(f => (
            <button key={f.id} onClick={() => { onInvite(f.id); onClose() }}
              className="flex items-center gap-3 w-full p-2 rounded-xl hover:bg-white/10 transition-colors">
              <Avatar src={f.avatar} name={`${f.firstName} ${f.lastName}`} size="sm" />
              <span className="text-white text-sm font-semibold">{f.firstName} {f.lastName}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ============ MAIN LIVE PAGE ============
export default function LivePage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [showGoLive, setShowGoLive] = useState(false)
  const [showInviteFriend, setShowInviteFriend] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')
  const [watching, setWatching] = useState<{
    streamId: string
    channelName: string
    channelAvatar: string
    title: string
    viewers: number
    participants: LiveParticipant[]
  } | null>(null)
  const [viewerCount, setViewerCount] = useState(0)
  const [joinedStreams, setJoinedStreams] = useState<Set<string>>(new Set())

  // Users who are live
  const liveUsers = users.filter(u => u.isLive && u.id !== user?.id)
  const isCurrentUserLive = currentUser.isLive

  // Filter live streams by category
  const channelStreams = liveStreams.filter(s => activeCategory === 'All' || s.category === activeCategory)
  const allStreams = [...channelStreams]

  const myUserInfo = { id: user?.id || currentUser.id, name: `${user?.firstName || currentUser.firstName} ${user?.lastName || currentUser.lastName}`, avatar: user?.avatar || currentUser.avatar || '' }

  const openStream = (stream: LiveStream) => {
    setViewerCount(stream.viewerCount)
    setWatching({
      streamId: stream.id,
      channelName: stream.channelName,
      channelAvatar: stream.channelAvatar,
      title: stream.title,
      viewers: stream.viewerCount,
      participants: stream.participants,
    })
  }

  const openUserStream = (u: User) => {
    setViewerCount(u.liveViewers || 0)
    const stream: LiveStream = {
      id: `user_live_${u.id}`,
      title: u.liveStreamTitle || `${u.firstName}'s Live Stream`,
      channelName: `${u.firstName} ${u.lastName}`,
      channelAvatar: u.avatar,
      viewerCount: u.liveViewers || 0,
      category: 'Talk',
      thumbnailUrl: '',
      isLive: true,
      participants: [{ id: u.id, name: `${u.firstName} ${u.lastName}`, avatar: u.avatar, isHost: true, isMuted: false, videoOn: true }],
    }
    setWatching({
      streamId: stream.id,
      channelName: stream.channelName,
      channelAvatar: stream.channelAvatar,
      title: stream.title,
      viewers: stream.viewerCount,
      participants: stream.participants,
    })
  }

  const startLive = (title: string, category: string) => {
    currentUser.isLive = true
    currentUser.liveStreamTitle = title
    currentUser.liveViewers = 0
    setShowGoLive(false)
    const stream: LiveStream = {
      id: `user_live_${currentUser.id}`,
      title,
      channelName: `${currentUser.firstName} ${currentUser.lastName}`,
      channelAvatar: currentUser.avatar,
      viewerCount: 0,
      category,
      thumbnailUrl: '',
      isLive: true,
      participants: [{ id: currentUser.id, name: `${currentUser.firstName} ${currentUser.lastName}`, avatar: currentUser.avatar, isHost: true, isMuted: false, videoOn: true }],
    }
    setWatching({
      streamId: stream.id,
      channelName: stream.channelName,
      channelAvatar: stream.channelAvatar,
      title: stream.title,
      viewers: 0,
      participants: stream.participants,
    })
    setJoinedStreams(prev => new Set(prev).add(stream.id))
  }

  const handleJoinStream = () => {
    if (watching) {
      setJoinedStreams(prev => new Set(prev).add(watching.streamId))
    }
  }

  const handleLeaveStream = () => {
    if (watching) {
      setJoinedStreams(prev => {
        const next = new Set(prev)
        next.delete(watching.streamId)
        return next
      })
    }
  }

  const handleInviteToStream = (userId: string) => {
    const invitedUser = users.find(u => u.id === userId)
    if (invitedUser && watching) {
      const newPart: LiveParticipant = {
        id: invitedUser.id,
        name: `${invitedUser.firstName} ${invitedUser.lastName}`,
        avatar: invitedUser.avatar,
        isHost: false,
        isMuted: false,
        videoOn: true,
      }
      setWatching(prev => prev ? { ...prev, participants: [...prev.participants, newPart] } : prev)
    }
  }

  if (watching) {
    const currentStreamJoined = joinedStreams.has(watching.streamId)
    return (
      <LiveViewer
        streamId={watching.streamId}
        title={watching.title}
        channelName={watching.channelName}
        channelAvatar={watching.channelAvatar}
        initialViewers={watching.viewers}
        viewerCount={viewerCount}
        setViewerCount={setViewerCount}
        initialParticipants={watching.participants}
        myUser={myUserInfo}
        onJoinStream={handleJoinStream}
        onLeaveStream={handleLeaveStream}
        hasJoined={currentStreamJoined}
        onClose={() => {
          setWatching(null)
          if (currentUser.isLive && watching.streamId === `user_live_${currentUser.id}`) {
            currentUser.isLive = false
            currentUser.liveStreamTitle = undefined
            currentUser.liveViewers = undefined
          }
        }}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Radio size={22} className="text-red-500" />
            <h1 className="text-xl font-bold text-gray-800">LIVE</h1>
          </div>
          <div className="flex items-center gap-2">
            {liveUsers.slice(0, 3).map(u => (
              <button key={u.id} onClick={() => openUserStream(u)}
                className="relative">
                <Avatar src={u.avatar} name={`${u.firstName} ${u.lastName}`} size="sm" />
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-red-500 border-2 border-white rounded-full" />
              </button>
            ))}
            {liveUsers.length > 3 && (
              <span className="text-xs text-gray-500 font-semibold">+{liveUsers.length - 3}</span>
            )}
            <button
              onClick={() => setShowGoLive(true)}
              className="ml-2 bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1.5 hover:from-red-600 hover:to-pink-600 transition-all shadow-sm">
              <Radio size={15} />
              Go Live
            </button>
          </div>
        </div>
        {/* "Who's Live" row */}
        {liveUsers.length > 0 && (
          <div className="border-t border-gray-100 px-4 py-2">
            <p className="text-xs font-semibold text-gray-500 mb-2 flex items-center gap-1">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              Live Now — {liveUsers.length} friends
            </p>
            <div className="flex gap-3 overflow-x-auto pb-1">
              {liveUsers.map(u => (
                <button key={u.id} onClick={() => openUserStream(u)}
                  className="flex flex-col items-center gap-1 flex-shrink-0 w-20">
                  <div className="relative">
                    <Avatar src={u.avatar} name={`${u.firstName} ${u.lastName}`} size="lg" />
                    <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-red-500 border-2 border-white rounded-full" />
                  </div>
                  <p className="text-[10px] font-semibold text-gray-700 truncate w-full text-center">{u.firstName}</p>
                  <span className="text-[8px] text-gray-400">{u.liveViewers} watching</span>
                </button>
              ))}
              {isCurrentUserLive && (
                <button onClick={() => setShowGoLive(true)} className="flex flex-col items-center gap-1 flex-shrink-0 w-20">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-400 to-pink-500 flex items-center justify-center">
                      <Camera size={18} className="text-white" />
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full" />
                  </div>
                  <p className="text-[10px] font-semibold text-gray-700">You</p>
                  <span className="text-[8px] text-green-500 font-semibold">LIVE</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Categories */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {liveCategories.map(cat => (
            <button key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${activeCategory === cat ? 'bg-red-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Channel streams */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {allStreams.map(stream => (
            <button
              key={stream.id}
              onClick={() => openStream(stream)}
              className="group text-left"
            >
              <div className="relative aspect-[9/16] rounded-xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 mb-2">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  LIVE
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-white font-semibold text-xs leading-tight truncate">{stream.title}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Avatar src={stream.channelAvatar} name={stream.channelName} size="xs" />
                    <span className="text-white/70 text-[10px]">{stream.channelName}</span>
                  </div>
                </div>
                <div className="absolute top-3 right-3 bg-black/50 rounded-full px-2 py-0.5 flex items-center gap-1">
                  <Users size={10} className="text-green-400" />
                  <span className="text-white text-[10px] font-semibold">{stream.viewerCount.toLocaleString()}</span>
                </div>
                {/* Participant indicator */}
                {stream.participants.length > 1 && (
                  <div className="absolute top-10 left-3 bg-black/50 rounded-full px-2 py-0.5 flex items-center gap-1">
                    <UserPlus size={10} className="text-green-400" />
                    <span className="text-white text-[9px] font-semibold">+{stream.participants.length - 1}</span>
                  </div>
                )}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-red-500/50 rounded-xl transition-all" />
              </div>
            </button>
          ))}
        </div>

        {allStreams.length === 0 && (
          <div className="text-center py-16">
            <Radio size={48} className="mx-auto text-gray-300 mb-3" />
            <p className="text-gray-500 font-semibold">No live streams in this category</p>
            <button onClick={() => setShowGoLive(true)} className="mt-4 bg-red-500 text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-red-600 transition-colors">
              Start one
            </button>
          </div>
        )}
      </div>

      {/* Go Live Modal */}
      {showGoLive && <GoLiveModal onClose={() => setShowGoLive(false)} onStart={startLive} />}

      {/* Invite Friend Modal */}
      {showInviteFriend && <InviteModal onClose={() => setShowInviteFriend(false)} onInvite={handleInviteToStream} />}
    </div>
  )
}
