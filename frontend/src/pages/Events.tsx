import { useState } from 'react'
import { Calendar, MapPin, Clock, Users, Plus, X, Search, Filter, ChevronDown, Globe, Home, Video, Sparkles, Camera, Share2 } from 'lucide-react'
import Avatar from '../components/common/Avatar'
import { events, currentUser } from '../data/mockData'
import type { EventItem } from '../types'
import Modal from '../components/common/Modal'

const categories = ['All', 'Technology', 'Arts', 'Fitness', 'Photography', 'Books', 'Music', 'Food']

function formatDate(dateStr: string) {
  const d = new Date(dateStr + 'T12:00:00')
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

function formatTime(time: string) {
  const [h, m] = time.split(':').map(Number)
  const ampm = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return `${hour}:${m.toString().padStart(2, '0')} ${ampm}`
}

function daysUntil(dateStr: string) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const d = new Date(dateStr + 'T12:00:00')
  const diff = Math.floor((d.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Tomorrow'
  if (diff < 0) return 'Past'
  return `In ${diff} days`
}

function CreateEventModal({ onClose }: { onClose: () => void }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [location, setLocation] = useState('')
  const [locationType, setLocationType] = useState<'online' | 'in-person'>('in-person')
  const [category, setCategory] = useState('Technology')

  const handleSubmit = () => {
    if (!title.trim() || !date || !time) return
    const newEvent: EventItem = {
      id: `event_new_${Date.now()}`,
      userId: currentUser.id,
      userName: `${currentUser.firstName} ${currentUser.lastName}`,
      userAvatar: currentUser.avatar,
      title: title.trim(),
      description: description.trim(),
      date,
      time,
      location: location.trim() || 'TBD',
      locationType,
      category,
      coverImage: '',
      attendees: 1,
      isInterested: false,
      isGoing: true,
      createdAt: new Date().toISOString(),
    }
    events.unshift(newEvent)
    onClose()
  }

  return (
    <Modal onClose={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-lg mx-auto overflow-hidden shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Sparkles size={18} className="text-purple-600" />
            Create Event
          </h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100"><X size={20} className="text-gray-500" /></button>
        </div>
        <div className="p-5 space-y-4">
          <div className="aspect-video bg-gradient-to-br from-purple-100 to-indigo-100 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-200">
            <div className="text-center">
              <Camera size={32} className="mx-auto text-gray-300 mb-1" />
              <p className="text-gray-400 text-xs font-semibold">Add Cover Image</p>
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-600 mb-1 block">Event Title</label>
            <input type="text" placeholder="What's your event called?"
              className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm focus:border-purple-500 focus:outline-none"
              value={title} onChange={e => setTitle(e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-600 mb-1 block">Description</label>
            <textarea placeholder="Describe your event..."
              className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm focus:border-purple-500 focus:outline-none min-h-[80px] resize-none"
              value={description} onChange={e => setDescription(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">Date</label>
              <input type="date"
                className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm focus:border-purple-500 focus:outline-none"
                value={date} onChange={e => setDate(e.target.value)} />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">Time</label>
              <input type="time"
                className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm focus:border-purple-500 focus:outline-none"
                value={time} onChange={e => setTime(e.target.value)} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">Category</label>
              <select value={category} onChange={e => setCategory(e.target.value)}
                className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm focus:border-purple-500 focus:outline-none bg-white">
                {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">Type</label>
              <div className="flex gap-2">
                <button onClick={() => setLocationType('in-person')}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${locationType === 'in-person' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
                  <Home size={14} className="inline mr-1" />
                  In Person
                </button>
                <button onClick={() => setLocationType('online')}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${locationType === 'online' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
                  <Video size={14} className="inline mr-1" />
                  Online
                </button>
              </div>
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-600 mb-1 block">Location</label>
            <input type="text" placeholder={locationType === 'online' ? 'e.g. Zoom / Google Meet link' : 'e.g. 123 Main St, City'}
              className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm focus:border-purple-500 focus:outline-none"
              value={location} onChange={e => setLocation(e.target.value)} />
          </div>
          <button onClick={handleSubmit} disabled={!title.trim() || !date || !time}
            className="w-full bg-purple-600 text-white py-3 rounded-xl font-bold text-sm hover:bg-purple-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
            <Sparkles size={16} />
            Create Event
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default function Events() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeFilter, setActiveFilter] = useState<'upcoming' | 'past'>('upcoming')
  const [localEvents, setLocalEvents] = useState(events)

  const toggleInterested = (id: string) => {
    setLocalEvents(prev => prev.map(e => e.id === id ? { ...e, isInterested: !e.isInterested } : e))
  }

  const toggleGoing = (id: string) => {
    setLocalEvents(prev => prev.map(e => e.id === id ? { ...e, isGoing: !e.isGoing } : e))
  }

  const filtered = localEvents.filter(e => {
    if (activeCategory !== 'All' && e.category !== activeCategory) return false
    if (search) {
      const q = search.toLowerCase()
      if (!e.title.toLowerCase().includes(q) && !e.description.toLowerCase().includes(q)) return false
    }
    const dayDiff = Math.floor((new Date(e.date + 'T12:00:00').getTime() - new Date().setHours(0, 0, 0, 0)) / (1000 * 60 * 60 * 24))
    if (activeFilter === 'upcoming' && dayDiff < 0) return false
    if (activeFilter === 'past' && dayDiff >= 0) return false
    return true
  })

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Calendar size={22} className="text-purple-600" />
            <h1 className="text-xl font-bold text-gray-800">Events</h1>
          </div>
          <button onClick={() => setShowCreateModal(true)}
            className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1.5 hover:bg-purple-700 transition-all shadow-sm">
            <Plus size={16} />
            Create Event
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search events..."
              className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-9 pr-4 text-sm focus:border-purple-500 focus:outline-none"
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="flex gap-2">
            <button onClick={() => setActiveFilter('upcoming')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${activeFilter === 'upcoming' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>
              Upcoming
            </button>
            <button onClick={() => setActiveFilter('past')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${activeFilter === 'past' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>
              Past
            </button>
          </div>
        </div>

        {/* Category pills */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${activeCategory === cat ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 mb-4 text-xs text-gray-500">
          <span className="flex items-center gap-1"><Calendar size={14} /> {localEvents.length} total events</span>
          <span className="flex items-center gap-1"><Users size={14} /> {localEvents.filter(e => e.isGoing).length} going</span>
          <span className="flex items-center gap-1"><Sparkles size={14} /> {localEvents.filter(e => e.isInterested).length} interested</span>
        </div>

        {/* Event list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map(event => (
            <div key={event.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              {/* Cover */}
              <div className={`h-32 bg-gradient-to-br ${event.locationType === 'online' ? 'from-purple-400 to-indigo-500' : 'from-emerald-400 to-teal-500'} relative`}>
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 text-center min-w-[56px]">
                  <p className="text-xs font-bold text-gray-800 uppercase">{new Date(event.date + 'T12:00:00').toLocaleDateString('en-US', { month: 'short' })}</p>
                  <p className="text-lg font-extrabold text-gray-900 -mt-0.5">{new Date(event.date + 'T12:00:00').getDate()}</p>
                </div>
                <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-sm rounded-full px-2 py-0.5">
                  <span className="text-white text-[10px] font-semibold">{daysUntil(event.date)}</span>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-start gap-3">
                  <Avatar src={event.userAvatar} name={event.userName} size="sm" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-800 text-sm">{event.title}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Hosted by {event.userName}</p>
                  </div>
                </div>

                <p className="text-xs text-gray-600 mt-2 line-clamp-2 leading-relaxed">{event.description}</p>

                <div className="space-y-1 mt-3 text-xs text-gray-500">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={13} className="text-purple-500" />
                    {formatDate(event.date)} at {formatTime(event.time)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={13} className="text-purple-500" />
                    {event.locationType === 'online' ? '🖥️ ' : '📍 '}{event.location.length > 40 ? event.location.slice(0, 40) + '...' : event.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users size={13} className="text-purple-500" />
                    {event.attendees} attending{event.maxAttendees ? ` · ${event.maxAttendees} max` : ''}
                  </span>
                </div>

                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
                  <button onClick={() => toggleGoing(event.id)}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${event.isGoing ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                    {event.isGoing ? 'Going' : 'Going?'}
                  </button>
                  <button onClick={() => toggleInterested(event.id)}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${event.isInterested ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                    {event.isInterested ? 'Interested' : 'Interest'}
                  </button>
                  <button className="px-3 py-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all">
                    <Share2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Calendar size={48} className="mx-auto text-gray-300 mb-3" />
            <p className="text-gray-500 font-semibold">No events found</p>
            <p className="text-gray-400 text-sm mt-1">Try changing the filters or create a new event</p>
          </div>
        )}
      </div>

      {showCreateModal && <CreateEventModal onClose={() => setShowCreateModal(false)} />}
    </div>
  )
}
