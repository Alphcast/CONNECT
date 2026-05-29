import { useState, useMemo } from 'react'
import { Sparkles, Shield, ThumbsUp, ThumbsDown, AlertTriangle, CheckCircle, XCircle, Eye, Clock, Brain, Zap, TrendingUp, Filter, ChevronRight } from 'lucide-react'
import Avatar from '../components/common/Avatar'
import { posts, users, currentUser } from '../data/mockData'
import type { Post } from '../types'

// ============ MOCK AI DATA ============
interface AIContentScore {
  postId: string
  userId: string
  userName: string
  userAvatar: string
  content: string
  relevanceScore: number
  reason: string
}

interface ModerationItem {
  id: string
  userId: string
  userName: string
  userAvatar: string
  content: string
  type: 'spam' | 'hate_speech' | 'harassment' | 'misinformation' | 'nudity' | 'violence' | 'self_harm'
  confidence: number
  status: 'pending' | 'approved' | 'rejected'
  reviewedBy?: string
  createdAt: string
}

const mockRecommendations: AIContentScore[] = [
  { postId: 'post_1', userId: 'user_2', userName: 'Sarah Johnson', userAvatar: '', content: 'Just finished reading "The Midnight Library" by Matt Haig...', relevanceScore: 92, reason: 'Matches your reading interests + book club activity' },
  { postId: 'post_2', userId: 'user_3', userName: 'Mike Chen', userAvatar: '', content: 'Sunset view from the top of Mount Tamalpais!...', relevanceScore: 85, reason: 'Similar to your liked hiking content' },
  { postId: 'post_3', userId: 'user_4', userName: 'Emily Rodriguez', userAvatar: '', content: 'New personal record today: 5K in 22:30!...', relevanceScore: 78, reason: 'Engages with fitness-related posts frequently' },
  { postId: 'post_4', userId: 'user_5', userName: 'David Kim', userAvatar: '', content: 'Teaching my daughter how to bake cookies today...', relevanceScore: 65, reason: 'Family content aligns with your network' },
  { postId: 'post_5', userId: 'user_6', userName: 'Jessica Brown', userAvatar: '', content: 'Just got engaged! 💍✨ The love of my life said yes!...', relevanceScore: 90, reason: 'High engagement predicted based on your reaction history' },
  { postId: 'post_6', userId: 'user_1', userName: 'Alex Morgan', userAvatar: '', content: 'Just deployed a new feature at work!...', relevanceScore: 88, reason: 'Tech content strongly matches your professional interests' },
]

const mockModerations: ModerationItem[] = [
  { id: 'mod_1', userId: 'user_3', userName: 'Mike Chen', userAvatar: '', content: 'Check out my new crypto scheme! Guaranteed 10x returns!!! 🚀🚀🚀 Click here: bit.ly/scam123', type: 'spam', confidence: 97, status: 'pending', createdAt: '2026-05-28T22:00:00Z' },
  { id: 'mod_2', userId: 'user_4', userName: 'Emily Rodriguez', userAvatar: '', content: 'You are all worthless and this group is a joke. Delete your accounts.', type: 'harassment', confidence: 94, status: 'rejected', reviewedBy: 'Alex Morgan', createdAt: '2026-05-28T20:00:00Z' },
  { id: 'mod_3', userId: 'user_5', userName: 'David Kim', userAvatar: '', content: 'Vaccines contain microchips that track your movements. Research the truth.', type: 'misinformation', confidence: 89, status: 'pending', createdAt: '2026-05-28T18:00:00Z' },
  { id: 'mod_4', userId: 'user_2', userName: 'Sarah Johnson', userAvatar: '', content: 'This photo contains explicit content that violates community guidelines.', type: 'nudity', confidence: 82, status: 'approved', reviewedBy: 'AI System', createdAt: '2026-05-28T16:00:00Z' },
  { id: 'mod_5', userId: 'user_6', userName: 'Jessica Brown', userAvatar: '', content: 'I will find you and make you pay for what you did.', type: 'violence', confidence: 96, status: 'approved', reviewedBy: 'Alex Morgan', createdAt: '2026-05-28T14:00:00Z' },
  { id: 'mod_6', userId: 'user_1', userName: 'Alex Morgan', userAvatar: '', content: 'BUY NOW LIMITED OFFER 90% DISCOUNT!!! Free iPhone!!!', type: 'spam', confidence: 91, status: 'pending', createdAt: '2026-05-28T12:00:00Z' },
]

const modTypeColors: Record<string, string> = {
  spam: 'bg-orange-100 text-orange-700',
  hate_speech: 'bg-red-100 text-red-700',
  harassment: 'bg-red-100 text-red-700',
  misinformation: 'bg-yellow-100 text-yellow-700',
  nudity: 'bg-pink-100 text-pink-700',
  violence: 'bg-red-100 text-red-700',
  self_harm: 'bg-purple-100 text-purple-700',
}

const modTypeLabels: Record<string, string> = {
  spam: 'Spam',
  hate_speech: 'Hate Speech',
  harassment: 'Harassment',
  misinformation: 'Misinformation',
  nudity: 'Nudity',
  violence: 'Violence',
  self_harm: 'Self Harm',
}

const modStatusIcons: Record<string, typeof CheckCircle> = {
  pending: Clock,
  approved: CheckCircle,
  rejected: XCircle,
}

const modStatusColors: Record<string, string> = {
  pending: 'text-yellow-500',
  approved: 'text-green-500',
  rejected: 'text-red-500',
}

// ============ RECOMMENDATION TAB ============
function RecommendationTab() {
  const [filterScore, setFilterScore] = useState(0)
  const [expanded, setExpanded] = useState<string | null>(null)

  const filtered = useMemo(() =>
    mockRecommendations.filter(r => r.relevanceScore >= filterScore),
    [filterScore]
  )

  return (
    <div className="space-y-4">
      {/* Score filter */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-semibold text-gray-700">Minimum Relevance Score</label>
          <span className="text-lg font-bold text-blue-600">{filterScore}%</span>
        </div>
        <input type="range" min="0" max="100" step="5" value={filterScore}
          onChange={e => setFilterScore(Number(e.target.value))}
          className="w-full accent-blue-600" />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>
      </div>

      {/* AI Insights Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Avg Score', value: '83%', icon: Brain, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Top Content', value: 'Tech', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Users Analyzed', value: '6', icon: Eye, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Recommendations', value: filtered.length.toString(), icon: Zap, color: 'text-orange-600', bg: 'bg-orange-50' },
        ].map(stat => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className={`${stat.bg} rounded-xl p-3 flex items-center gap-3`}>
              <div className={`w-9 h-9 rounded-lg ${stat.color.replace('text-', 'bg-').replace('600', '100')} flex items-center justify-center`}>
                <Icon size={18} className={stat.color} />
              </div>
              <div>
                <p className="text-xs text-gray-500">{stat.label}</p>
                <p className="text-lg font-bold text-gray-800">{stat.value}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* AI recommendation cards */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-800 text-sm flex items-center gap-2">
          <Sparkles size={16} className="text-blue-600" />
          AI-Powered Content Recommendations
        </h3>
        {filtered.map((rec, i) => (
          <div key={rec.postId} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <Avatar src={rec.userAvatar} name={rec.userName} size="md" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-gray-800">{rec.userName}</p>
                  <div className="flex items-center gap-1 shrink-0">
                    <div className={`w-10 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      rec.relevanceScore >= 85 ? 'bg-green-100 text-green-700' :
                      rec.relevanceScore >= 70 ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {rec.relevanceScore}%
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">Priority #{i + 1}</p>
                <p className="text-sm text-gray-700 mt-2 line-clamp-2">{rec.content}</p>
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-[10px] bg-blue-50 text-blue-600 font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Brain size={10} />
                    AI Match
                  </span>
                  <span className="text-[10px] text-gray-500">{rec.reason}</span>
                </div>
                <div className="flex items-center gap-2 mt-3 pt-2 border-t border-gray-50">
                  <button className="flex items-center gap-1 text-green-600 text-xs font-semibold px-3 py-1 rounded-lg bg-green-50 hover:bg-green-100 transition-colors">
                    <ThumbsUp size={13} /> Show More Like This
                  </button>
                  <button className="flex items-center gap-1 text-red-500 text-xs font-semibold px-3 py-1 rounded-lg bg-red-50 hover:bg-red-100 transition-colors">
                    <ThumbsDown size={13} /> Not Interested
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ============ MODERATION TAB ============
function ModerationTab() {
  const [modFilter, setModFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all')
  const [items, setItems] = useState(mockModerations)

  const handleAction = (id: string, action: 'approved' | 'rejected') => {
    setItems(prev => prev.map(m => m.id === id ? {
      ...m,
      status: action,
      reviewedBy: action === 'approved' ? 'AI System' : currentUser.firstName + ' ' + currentUser.lastName,
    } : m))
  }

  const filtered = modFilter === 'all' ? items : items.filter(m => m.status === modFilter)
  const stats = {
    pending: items.filter(m => m.status === 'pending').length,
    approved: items.filter(m => m.status === 'approved').length,
    rejected: items.filter(m => m.status === 'rejected').length,
  }

  return (
    <div className="space-y-4">
      {/* Moderation Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Pending', value: stats.pending, icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50' },
          { label: 'Approved', value: stats.approved, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Rejected', value: stats.rejected, icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' },
        ].map(stat => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className={`${stat.bg} rounded-xl p-3 flex items-center gap-3`}>
              <Icon size={18} className={stat.color} />
              <div>
                <p className="text-[10px] text-gray-500">{stat.label}</p>
                <p className="text-xl font-bold text-gray-800">{stat.value}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {(['all', 'pending', 'approved', 'rejected'] as const).map(f => (
          <button key={f} onClick={() => setModFilter(f)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all capitalize ${
              modFilter === f ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 border border-gray-200'
            }`}>
            {f}
          </button>
        ))}
      </div>

      {/* Moderation queue */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-800 text-sm flex items-center gap-2">
          <Shield size={16} className="text-indigo-600" />
          AI Moderation Queue
        </h3>
        {filtered.map(mod => {
          const StatusIcon = modStatusIcons[mod.status]
          return (
            <div key={mod.id} className={`bg-white rounded-xl shadow-sm border p-4 transition-all ${
              mod.status === 'pending' ? 'border-yellow-200' :
              mod.status === 'approved' ? 'border-green-200' : 'border-red-200'
            }`}>
              <div className="flex items-start gap-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                  mod.type === 'spam' ? 'bg-orange-100' :
                  mod.type === 'misinformation' ? 'bg-yellow-100' : 'bg-red-100'
                }`}>
                  <AlertTriangle size={16} className={
                    mod.type === 'spam' ? 'text-orange-600' :
                    mod.type === 'misinformation' ? 'text-yellow-600' : 'text-red-600'
                  } />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Avatar src={mod.userAvatar} name={mod.userName} size="xs" />
                      <p className="text-sm font-semibold text-gray-800">{mod.userName}</p>
                    </div>
                    <StatusIcon size={16} className={modStatusColors[mod.status]} />
                  </div>
                  <p className="text-xs text-gray-600 mt-1.5 bg-gray-50 rounded-lg p-2 italic">{mod.content}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${modTypeColors[mod.type]}`}>
                      {modTypeLabels[mod.type]}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      mod.confidence >= 90 ? 'bg-red-100 text-red-700' :
                      mod.confidence >= 80 ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {mod.confidence}% confidence
                    </span>
                    {mod.reviewedBy && (
                      <span className="text-[10px] text-gray-400">Reviewed by {mod.reviewedBy}</span>
                    )}
                  </div>
                  {mod.status === 'pending' && (
                    <div className="flex items-center gap-2 mt-3 pt-2 border-t border-gray-50">
                      <button onClick={() => handleAction(mod.id, 'approved')}
                        className="flex items-center gap-1 text-green-600 text-xs font-bold px-3 py-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors">
                        <CheckCircle size={13} /> Approve
                      </button>
                      <button onClick={() => handleAction(mod.id, 'rejected')}
                        className="flex items-center gap-1 text-red-600 text-xs font-bold px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 transition-colors">
                        <XCircle size={13} /> Reject
                      </button>
                      <span className="text-[10px] text-gray-400 ml-auto">AI recommends {mod.confidence >= 85 ? 'rejection' : 'review'}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ============ MAIN AI CONTENT PAGE ============
export default function AIContent() {
  const [activeTab, setActiveTab] = useState<'recommendations' | 'moderation'>('recommendations')

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center gap-3 mb-3">
            <Brain size={22} className="text-indigo-600" />
            <div>
              <h1 className="text-xl font-bold text-gray-800">AI Content</h1>
              <p className="text-xs text-gray-500">Powered by advanced machine learning</p>
            </div>
          </div>

          {/* Tab ribbon */}
          <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => setActiveTab('recommendations')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'recommendations' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Sparkles size={16} />
              Recommendations
            </button>
            <button
              onClick={() => setActiveTab('moderation')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'moderation' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Shield size={16} />
              Moderation
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {activeTab === 'recommendations' ? <RecommendationTab /> : <ModerationTab />}
      </div>
    </div>
  )
}
