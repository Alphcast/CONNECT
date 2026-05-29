import { useState, useRef, useCallback, useEffect } from 'react'
import { X, Image, Video, Upload, Shield, HardDrive, Globe, Clock, Plus, Camera, FileWarning, Mic, Square, Play, Trash2, Type, Film, StopCircle } from 'lucide-react'

type Mode = 'media' | 'text' | 'voice' | 'record'

interface MediaUploadModalProps {
  isOpen: boolean
  onClose: () => void
}

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'video/mp4', 'video/quicktime', 'video/x-msvideo']
const VOICE_MAX_SEC = 180
const RECORD_MAX_SEC = 300

const tabs: { mode: Mode; label: string; icon: typeof Image }[] = [
  { mode: 'media', label: 'Media', icon: Image },
  { mode: 'text', label: 'Text', icon: Type },
  { mode: 'voice', label: 'Voice', icon: Mic },
  { mode: 'record', label: 'Record', icon: Film },
]

export default function MediaUploadModal({ isOpen, onClose }: MediaUploadModalProps) {
  const [mode, setMode] = useState<Mode>('media')
  const [selectedFile, setSelectedFile] = useState<{ name: string; size: number; type: string } | null>(null)
  const [uploading, setUploading] = useState(false)
  const [uploaded, setUploaded] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [dragError, setDragError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const dropZoneRef = useRef<HTMLDivElement>(null)

  // Text post state
  const [textContent, setTextContent] = useState('')

  // Voice recording state
  const [voiceState, setVoiceState] = useState<'idle' | 'recording' | 'done'>('idle')
  const [voiceTime, setVoiceTime] = useState(0)
  const voiceTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const [voiceBlob, setVoiceBlob] = useState<Blob | null>(null)

  // Video recording state
  const [recordState, setRecordState] = useState<'idle' | 'recording' | 'done'>('idle')
  const [recordTime, setRecordTime] = useState(0)
  const recordTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const videoRecorderRef = useRef<MediaRecorder | null>(null)
  const [recordBlob, setRecordBlob] = useState<Blob | null>(null)
  const previewVideoRef = useRef<HTMLVideoElement>(null)

  // Story expiry
  const [storyExpiry, setStoryExpiry] = useState(24)
  const expiryOptions = [18, 24, 36, 48]

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  }

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60)
    const s = sec % 60
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  const isValidFile = (file: File) => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      const ext = file.name.split('.').pop()?.toLowerCase()
      const validExts = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'mp4', 'mov', 'avi']
      if (!ext || !validExts.includes(ext)) return false
    }
    if (file.size > 100 * 1024 * 1024) return false
    return true
  }

  const processFile = (file: File) => {
    if (!isValidFile(file)) {
      setDragError('Invalid file. Accepted: JPEG, PNG, GIF, WebP, MP4, MOV, AVI (max 100MB)')
      return
    }
    setDragError('')
    setSelectedFile({ name: file.name, size: file.size, type: file.type })
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) processFile(file)
  }

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
    setDragError('')
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (dropZoneRef.current && !dropZoneRef.current.contains(e.relatedTarget as Node)) {
      setIsDragging(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    const files = e.dataTransfer.files
    if (files.length > 0) processFile(files[0])
  }, [])

  const handleUpload = () => {
    if (!selectedFile) return
    setUploading(true)
    setTimeout(() => {
      setUploading(false)
      setUploaded(true)
    }, 1500)
  }

  const handleReset = () => {
    setSelectedFile(null)
    setUploading(false)
    setUploaded(false)
    setTextContent('')
    setVoiceState('idle')
    setVoiceTime(0)
    setVoiceBlob(null)
    setRecordState('idle')
    setRecordTime(0)
    setRecordBlob(null)
    setStoryExpiry(24)
    setDragError('')
    onClose()
    setTimeout(() => setMode('media'), 300)
  }

  // ============ VOICE RECORDING ============
  const startVoiceRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      mediaRecorderRef.current = recorder
      const chunks: BlobPart[] = []

      recorder.ondataavailable = (e) => chunks.push(e.data)
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' })
        setVoiceBlob(blob)
        stream.getTracks().forEach(t => t.stop())
      }

      recorder.start()
      setVoiceState('recording')

      voiceTimerRef.current = setInterval(() => {
        setVoiceTime(prev => {
          if (prev >= VOICE_MAX_SEC) {
            stopVoiceRecording()
            return VOICE_MAX_SEC
          }
          return prev + 1
        })
      }, 1000)
    } catch {
      setVoiceState('idle')
    }
  }

  const stopVoiceRecording = () => {
    if (mediaRecorderRef.current?.state === 'recording') {
      mediaRecorderRef.current.stop()
    }
    if (voiceTimerRef.current) clearInterval(voiceTimerRef.current)
    setVoiceState('done')
  }

  const discardVoice = () => {
    setVoiceBlob(null)
    setVoiceTime(0)
    setVoiceState('idle')
  }

  // ============ VIDEO RECORDING ============
  const startVideoRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      if (previewVideoRef.current) {
        previewVideoRef.current.srcObject = stream
      }
      const recorder = new MediaRecorder(stream)
      videoRecorderRef.current = recorder
      const chunks: BlobPart[] = []

      recorder.ondataavailable = (e) => chunks.push(e.data)
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' })
        setRecordBlob(blob)
        stream.getTracks().forEach(t => t.stop())
        if (previewVideoRef.current) {
          previewVideoRef.current.srcObject = null
        }
      }

      recorder.start()
      setRecordState('recording')

      recordTimerRef.current = setInterval(() => {
        setRecordTime(prev => {
          if (prev >= RECORD_MAX_SEC) {
            stopVideoRecording()
            return RECORD_MAX_SEC
          }
          return prev + 1
        })
      }, 1000)
    } catch {
      setRecordState('idle')
    }
  }

  const stopVideoRecording = () => {
    if (videoRecorderRef.current?.state === 'recording') {
      videoRecorderRef.current.stop()
    }
    if (recordTimerRef.current) clearInterval(recordTimerRef.current)
    setRecordState('done')
  }

  const discardVideo = () => {
    setRecordBlob(null)
    setRecordTime(0)
    setRecordState('idle')
  }

  const simulateTextPost = () => {
    setUploading(true)
    setTimeout(() => {
      setUploading(false)
      setUploaded(true)
    }, 800)
  }

  const simulateVoicePost = () => {
    setUploading(true)
    setTimeout(() => {
      setUploading(false)
      setUploaded(true)
    }, 1200)
  }

  const simulateVideoPost = () => {
    setUploading(true)
    setTimeout(() => {
      setUploading(false)
      setUploaded(true)
    }, 1500)
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (voiceTimerRef.current) clearInterval(voiceTimerRef.current)
      if (recordTimerRef.current) clearInterval(recordTimerRef.current)
    }
  }, [])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-800">Create Post</h2>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-gray-100">
            <X size={22} className="text-gray-500" />
          </button>
        </div>

        <div className="p-5">
          {/* Mode Tabs */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-5 overflow-x-auto">
            {tabs.map(tab => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.mode}
                  className={`flex items-center gap-1.5 flex-1 py-2 px-3 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
                    mode === tab.mode ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'
                  }`}
                  onClick={() => { setMode(tab.mode); setUploaded(false); setDragError('') }}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* ============ MEDIA MODE ============ */}
          {mode === 'media' && !selectedFile && !uploaded && (
            <>
              <div
                ref={dropZoneRef}
                onDragEnter={handleDragEnter}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                  isDragging ? 'border-blue-500 bg-blue-50 scale-[1.02]'
                    : dragError ? 'border-red-300 bg-red-50'
                    : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50/30'
                }`}
                onClick={() => !isDragging && fileInputRef.current?.click()}
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors ${
                  isDragging ? 'bg-blue-200' : dragError ? 'bg-red-100' : 'bg-blue-100'
                }`}>
                  {dragError ? <FileWarning size={32} className="text-red-500" /> : <Plus size={32} className="text-blue-600" />}
                </div>
                <p className="text-lg font-semibold text-gray-700 mb-1">
                  {isDragging ? 'Drop it here!' : 'Add photos or videos'}
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  {isDragging ? 'Release to upload' : 'Drag & drop or click to upload'}
                </p>
                {dragError && <p className="text-xs text-red-500 mb-2">{dragError}</p>}
                <div className="flex items-center justify-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Image size={14} /> JPEG, PNG, GIF, WebP</span>
                  <span className="flex items-center gap-1"><Video size={14} /> MP4, MOV, AVI</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-5">
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <Shield size={20} className="text-green-500 mx-auto mb-1" />
                  <p className="text-[10px] font-semibold text-gray-500">Auto Compression</p>
                  <p className="text-[9px] text-gray-400">Up to 80% smaller</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <Globe size={20} className="text-blue-500 mx-auto mb-1" />
                  <p className="text-[10px] font-semibold text-gray-500">CDN Delivery</p>
                  <p className="text-[9px] text-gray-400">Global edge cache</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <Clock size={20} className="text-purple-500 mx-auto mb-1" />
                  <p className="text-[10px] font-semibold text-gray-500">Expiry</p>
                  <p className="text-[9px] text-gray-400">{storyExpiry}h duration</p>
                </div>
              </div>

              {/* Expiry picker */}
              <ExpiryPicker value={storyExpiry} onChange={setStoryExpiry} />

              <input ref={fileInputRef} type="file" accept="image/*,video/*" className="hidden" onChange={handleFileSelect} />
            </>
          )}

          {mode === 'media' && selectedFile && !uploaded && (
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  {selectedFile.type.startsWith('video/') ? <Video size={20} className="text-white" /> : <Image size={20} className="text-white" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-700 truncate">{selectedFile.name}</p>
                  <p className="text-xs text-gray-500">{formatSize(selectedFile.size)}</p>
                </div>
                <button onClick={() => setSelectedFile(null)} className="p-1 hover:bg-gray-200 rounded-full">
                  <X size={16} className="text-gray-400" />
                </button>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-3 flex items-center gap-3">
                <HardDrive size={18} className="text-green-600 flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-green-700">Smart Compression</span>
                    <span className="text-green-600">~{Math.floor(Math.random() * 40 + 40)}% smaller</span>
                  </div>
                  <div className="h-1.5 bg-green-200 rounded-full">
                    <div className="h-1.5 bg-green-500 rounded-full" style={{ width: `${Math.random() * 30 + 50}%` }} />
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 flex items-center gap-3">
                <Globe size={18} className="text-blue-600 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-blue-700">CDN Delivery Ready</p>
                  <p className="text-[10px] text-blue-500">Will be served from 12 global edge locations</p>
                </div>
              </div>
              {/* Expiry picker */}
              <ExpiryPicker value={storyExpiry} onChange={setStoryExpiry} />
            </div>
          )}

          {/* ============ TEXT MODE ============ */}
          {mode === 'text' && !uploaded && (
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Type size={18} className="text-white" />
                </div>
                <textarea
                  className="flex-1 border-0 resize-none text-lg placeholder-gray-400 focus:outline-none min-h-[160px] leading-relaxed"
                  placeholder="What's on your mind?"
                  value={textContent}
                  onChange={e => setTextContent(e.target.value)}
                  autoFocus
                />
              </div>
              <div className="flex items-center justify-between text-xs text-gray-400 border-t border-gray-100 pt-3">
                <span>{textContent.length} characters</span>
                {textContent.length > 0 && (
                  <button onClick={() => setTextContent('')} className="text-red-400 hover:text-red-500">
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
              <ExpiryPicker value={storyExpiry} onChange={setStoryExpiry} />
              <button
                className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!textContent.trim()}
                onClick={simulateTextPost}
              >
                <Type size={16} className="inline mr-1.5" />
                Publish Text Post
              </button>
            </div>
          )}

          {/* ============ VOICE MODE ============ */}
          {mode === 'voice' && !uploaded && (
            <div className="space-y-5">
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 text-center">
                <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-4 transition-all ${
                  voiceState === 'recording' ? 'bg-red-100 animate-pulse' : voiceState === 'done' ? 'bg-green-100' : 'bg-purple-100'
                }`}>
                  {voiceState === 'idle' && <Mic size={40} className="text-purple-600" />}
                  {voiceState === 'recording' && (
                    <div className="relative">
                      <Mic size={40} className="text-red-500" />
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
                    </div>
                  )}
                  {voiceState === 'done' && <Play size={40} className="text-green-600" />}
                </div>

                <p className="text-3xl font-bold font-mono mb-2">
                  {formatTimer(voiceTime)}
                </p>
                <p className="text-xs text-gray-400 mb-4">
                  Max {formatTimer(VOICE_MAX_SEC)}
                </p>

                {/* Waveform visualization when recording */}
                {voiceState === 'recording' && (
                  <div className="flex items-center justify-center gap-0.5 h-8 mb-4">
                    {Array.from({ length: 40 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-1 bg-red-400 rounded-full animate-pulse"
                        style={{
                          height: `${Math.random() * 24 + 4}px`,
                          animationDelay: `${i * 0.05}s`,
                          animationDuration: '0.5s',
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* Voice blob info when done */}
                {voiceState === 'done' && voiceBlob && (
                  <p className="text-xs text-gray-500 mb-4">
                    Recorded {formatSize(voiceBlob.size)}
                  </p>
                )}
              </div>

              <ExpiryPicker value={storyExpiry} onChange={setStoryExpiry} />

              <div className="flex gap-3">
                {voiceState === 'idle' && (
                  <button
                    className="w-full bg-purple-600 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
                    onClick={startVoiceRecording}
                  >
                    <Mic size={18} />
                    Start Recording
                  </button>
                )}
                {voiceState === 'recording' && (
                  <button
                    className="w-full bg-red-500 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                    onClick={stopVoiceRecording}
                  >
                    <Square size={18} />
                    Stop Recording
                  </button>
                )}
                {voiceState === 'done' && (
                  <>
                    <button
                      className="flex-1 bg-gray-100 text-gray-600 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                      onClick={discardVoice}
                    >
                      <Trash2 size={16} />
                      Discard
                    </button>
                    <button
                      className="flex-1 bg-purple-600 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
                      onClick={simulateVoicePost}
                    >
                      <Upload size={16} />
                      Publish Voice
                    </button>
                  </>
                )}
              </div>

              {voiceState !== 'idle' && (
                <div className="text-center text-xs text-gray-400">
                  {voiceState === 'recording' && <span className="text-red-500">● Recording... max {formatTimer(VOICE_MAX_SEC)}</span>}
                  {voiceState === 'done' && <span className="text-green-600">✓ Recording complete</span>}
                </div>
              )}
            </div>
          )}

          {/* ============ RECORD MODE ============ */}
          {mode === 'record' && !uploaded && (
            <div className="space-y-5">
              <div className="bg-black rounded-xl overflow-hidden relative">
                {/* Camera preview */}
                {recordState !== 'done' && (
                  <video
                    ref={previewVideoRef}
                    className="w-full aspect-[3/4] object-cover bg-gray-900"
                    autoPlay
                    muted
                    playsInline
                  />
                )}
                {recordState === 'idle' && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-900/80">
                    <Camera size={48} className="text-white/50" />
                  </div>
                )}

                {/* Timer overlay */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/60 rounded-full px-4 py-1.5">
                  <p className="text-white font-mono font-bold text-lg flex items-center gap-2">
                    {recordState === 'recording' && <span className="w-2 h-2 bg-red-500 rounded-full animate-ping" />}
                    {formatTimer(recordTime)}
                  </p>
                </div>

                {/* Max time warning */}
                {recordState === 'recording' && recordTime > RECORD_MAX_SEC - 30 && (
                  <div className="absolute top-14 left-1/2 -translate-x-1/2 bg-red-500/80 text-white text-xs rounded-full px-3 py-1 animate-pulse">
                    Max {formatTimer(RECORD_MAX_SEC)} — stopping soon
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                {recordState === 'idle' && (
                  <button
                    className="w-full bg-red-500 text-white py-3 rounded-xl font-semibold text-sm hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                    onClick={startVideoRecording}
                  >
                    <Film size={18} />
                    Start Recording
                  </button>
                )}
                {recordState === 'recording' && (
                  <button
                    className="w-full bg-red-600 text-white py-3 rounded-xl font-semibold text-sm hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                    onClick={stopVideoRecording}
                  >
                    <StopCircle size={20} />
                    Stop Recording
                  </button>
                )}
                {recordState === 'done' && (
                  <>
                    <button
                      className="flex-1 bg-gray-100 text-gray-600 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                      onClick={discardVideo}
                    >
                      <Trash2 size={16} />
                      Discard
                    </button>
                    <button
                      className="flex-1 bg-red-500 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                      onClick={simulateVideoPost}
                    >
                      <Upload size={16} />
                      Post to Story
                    </button>
                  </>
                )}
              </div>

              <ExpiryPicker value={storyExpiry} onChange={setStoryExpiry} />

              <div className="flex items-center gap-3 text-xs text-gray-400 justify-center">
                <span className="flex items-center gap-1"><Film size={14} /> Max {formatTimer(RECORD_MAX_SEC)}</span>
                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                <span className="flex items-center gap-1"><Clock size={14} /> Story ({storyExpiry}h)</span>
                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                <span className="flex items-center gap-1"><Globe size={14} /> CDN ready</span>
              </div>
            </div>
          )}

          {/* ============ UPLOADING ============ */}
          {uploading && (
            <div className="space-y-3 py-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Processing...</span>
                <span className="text-gray-500 font-semibold">75%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full">
                <div className="h-2 bg-blue-600 rounded-full animate-pulse" style={{ width: '75%' }} />
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <Shield size={12} />
                {mode === 'voice' ? 'Processing audio...' : mode === 'record' ? 'Processing video...' : 'Compressing & optimizing...'}
              </div>
            </div>
          )}

          {/* ============ UPLOADED SUCCESS ============ */}
          {uploaded && (
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Upload size={28} className="text-green-600" />
              </div>
              <p className="text-lg font-semibold text-gray-800 mb-1">
                {mode === 'record' ? 'Story Posted!' : mode === 'voice' ? 'Voice Post Published!' : mode === 'text' ? 'Post Published!' : 'Post Created!'}
              </p>
              <p className="text-sm text-gray-500 mb-4">
                {mode === 'record'
                  ? `Your video story will be available for ${storyExpiry} hours`
                  : `Your post will be available for ${storyExpiry} hours`}
              </p>
              <p className="text-xs text-gray-400 mb-4 flex items-center justify-center gap-1">
                <Globe size={12} />
                Delivered via CDN to 12 edge locations
              </p>
            </div>
          )}

          {/* ============ MEDIA MODE ACTION BUTTONS ============ */}
          {mode === 'media' && (
            <div className="flex gap-3 mt-5">
              {!selectedFile && !uploaded && (
                <button
                  className="flex-1 bg-blue-600 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Plus size={16} className="inline mr-1.5" />
                  Select from Computer
                </button>
              )}
              {selectedFile && !uploading && !uploaded && (
                <>
                  <button
                    className="flex-1 bg-gray-100 text-gray-600 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors"
                    onClick={() => setSelectedFile(null)}
                  >
                    Cancel
                  </button>
                  <button
                    className="flex-1 bg-blue-600 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors"
                    onClick={handleUpload}
                  >
                    <Upload size={16} className="inline mr-1.5" />
                    Publish Post
                  </button>
                </>
              )}
              {uploaded && (
                <button className="flex-1 bg-blue-600 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors" onClick={handleReset}>
                  Done
                </button>
              )}
            </div>
          )}

          {/* Done button for text/voice/record after upload */}
          {(mode === 'text' || mode === 'voice' || mode === 'record') && uploaded && (
            <div className="flex gap-3 mt-5">
              <button className="flex-1 bg-blue-600 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors" onClick={handleReset}>
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function ExpiryPicker({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const options = [18, 24, 36, 48]
  return (
    <div className="bg-gray-50 rounded-xl p-3">
      <p className="text-xs font-semibold text-gray-500 mb-2 flex items-center gap-1">
        <Clock size={12} />
        Post expires after
      </p>
      <div className="flex gap-2">
        {options.map(h => (
          <button
            key={h}
            type="button"
            onClick={() => onChange(h)}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
              value === h
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300'
            }`}
          >
            {h}h
          </button>
        ))}
      </div>
    </div>
  )
}
