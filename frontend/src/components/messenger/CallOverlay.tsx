import { useState, useEffect, useRef } from 'react'
import { Phone, PhoneOff, Video, VideoOff, Mic, MicOff, Maximize2, Minimize2 } from 'lucide-react'
import type { MessageParticipant } from '../../types'
import Avatar from '../common/Avatar'

interface CallOverlayProps {
  type: 'audio' | 'video'
  participant: MessageParticipant
  onEnd: () => void
}

export default function CallOverlay({ type, participant, onEnd }: CallOverlayProps) {
  const [callState, setCallState] = useState<'ringing' | 'connecting' | 'connected'>('ringing')
  const [duration, setDuration] = useState(0)
  const [muted, setMuted] = useState(false)
  const [videoEnabled, setVideoEnabled] = useState(type === 'video')
  const [pipMode, setPipMode] = useState(false)
  const localVideoRef = useRef<HTMLVideoElement>(null)
  const remoteVideoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  useEffect(() => {
    if (type === 'video') {
      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(stream => {
          streamRef.current = stream
          if (localVideoRef.current) localVideoRef.current.srcObject = stream
          setTimeout(() => setCallState('connected'), 800)
        })
        .catch(() => {
          setTimeout(() => setCallState('connected'), 500)
        })
    } else {
      navigator.mediaDevices.getUserMedia({ audio: true })
        .then(stream => {
          streamRef.current = stream
          setTimeout(() => setCallState('connected'), 800)
        })
        .catch(() => {
          setTimeout(() => setCallState('connected'), 500)
        })
    }

    const ring = setTimeout(() => setCallState('connecting'), 1200)
    return () => {
      clearTimeout(ring)
      streamRef.current?.getTracks().forEach(t => t.stop())
    }
  }, [type])

  useEffect(() => {
    if (callState === 'connected') {
      const timer = setInterval(() => setDuration(d => d + 1), 1000)
      return () => clearInterval(timer)
    }
  }, [callState])

  const toggleMute = () => {
    streamRef.current?.getAudioTracks().forEach(t => { t.enabled = muted })
    setMuted(m => !m)
  }

  const toggleVideo = () => {
    streamRef.current?.getVideoTracks().forEach(t => { t.enabled = videoEnabled })
    setVideoEnabled(v => !v)
  }

  const endCall = () => {
    streamRef.current?.getTracks().forEach(t => t.stop())
    onEnd()
  }

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60)
    const s = sec % 60
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Background gradient animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Video call layout */}
      {type === 'video' && (
        <>
          {/* Remote video (full screen) */}
          <div className="absolute inset-0 bg-gray-800">
            {callState === 'connected' ? (
              <video ref={remoteVideoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <Avatar src={participant.avatar} name={participant.name} size="3xl" />
                  <p className="text-white text-xl font-semibold mt-4">{participant.name}</p>
                  <p className="text-white/50 text-sm mt-1">
                    {callState === 'ringing' ? 'Ringing...' : 'Connecting...'}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Local video (PIP) */}
          {callState === 'connected' && (
            <div
              className={`absolute ${pipMode ? 'inset-0 z-10' : 'top-4 right-4 w-36 h-48'} rounded-xl overflow-hidden shadow-2xl border-2 border-white/20 cursor-pointer transition-all duration-300`}
              onClick={() => setPipMode(p => !p)}
            >
              <video ref={localVideoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
              {!videoEnabled && (
                <div className="absolute inset-0 bg-gray-700 flex items-center justify-center">
                  <VideoOff size={24} className="text-white/50" />
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Audio call layout */}
      {type === 'audio' && (
        <div className="text-center relative z-10">
          <div className="relative inline-block">
            <Avatar src={participant.avatar} name={participant.name} size="3xl" />
            {callState === 'connected' && (
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-4 border-gray-900 rounded-full" />
            )}
          </div>
          <p className="text-white text-2xl font-bold mt-5">{participant.name}</p>
          <p className="text-white/50 text-sm mt-1">
            {callState === 'ringing' ? 'Ringing...' : callState === 'connecting' ? 'Connecting...' : formatDuration(duration)}
          </p>

          {/* Audio wave animation */}
          {callState === 'connected' && (
            <div className="flex items-center justify-center gap-1 mt-8 h-12">
              {Array.from({ length: 30 }).map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-blue-400/60 rounded-full animate-pulse"
                  style={{
                    height: `${Math.random() * 32 + 8}px`,
                    animationDelay: `${i * 0.08}s`,
                    animationDuration: '0.6s',
                  }}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Call controls */}
      <div className={`absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent ${type === 'video' ? '' : 'pb-16'}`}>
        {callState === 'ringing' || callState === 'connecting' ? (
          <div className="flex justify-center">
            <button
              onClick={endCall}
              className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-all hover:scale-105 shadow-lg"
            >
              <PhoneOff size={28} className="text-white" />
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-6">
            {/* Mute */}
            <button
              onClick={toggleMute}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-all hover:scale-105 ${
                muted ? 'bg-red-500 text-white' : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              {muted ? <MicOff size={22} /> : <Mic size={22} />}
            </button>

            {/* Toggle video (only in video calls) */}
            {type === 'video' && (
              <button
                onClick={toggleVideo}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all hover:scale-105 ${
                  !videoEnabled ? 'bg-red-500 text-white' : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                {videoEnabled ? <Video size={22} /> : <VideoOff size={22} />}
              </button>
            )}

            {/* PIP toggle (video only) */}
            {type === 'video' && callState === 'connected' && (
              <button
                onClick={() => setPipMode(p => !p)}
                className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all hover:scale-105"
              >
                {pipMode ? <Minimize2 size={22} /> : <Maximize2 size={22} />}
              </button>
            )}

            {/* End call */}
            <button
              onClick={endCall}
              className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-all hover:scale-105 shadow-lg"
            >
              <PhoneOff size={28} className="text-white" />
            </button>

            {/* Duration display (audio) or video */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/40 rounded-full px-4 py-1.5">
              <p className="text-white/80 text-sm font-mono">{formatDuration(duration)}</p>
            </div>
          </div>
        )}
      </div>

      {/* Connected label */}
      {callState === 'connected' && type === 'video' && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 text-center">
          <p className="text-white text-lg font-semibold">{participant.name}</p>
          <p className="text-white/50 text-xs mt-0.5">{formatDuration(duration)}</p>
        </div>
      )}
    </div>
  )
}
