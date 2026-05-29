import { useState } from 'react'
import { Briefcase, Search, MapPin, Clock, Users, Plus, X, DollarSign, Send, Filter, ChevronDown, Building, UserCheck } from 'lucide-react'
import Avatar from '../components/common/Avatar'
import { jobPosts, currentUser } from '../data/mockData'
import type { JobPost } from '../types'
import Card from '../components/common/Card'
import Modal from '../components/common/Modal'

const categories = ['All', 'Engineering', 'Design', 'Writing', 'Fitness', 'Photography', 'Publishing', 'Education']
const typeFilters = ['All', 'seeking', 'hiring']

const employmentTypeLabels: Record<string, string> = {
  'full-time': 'Full-Time',
  'part-time': 'Part-Time',
  'contract': 'Contract',
  'internship': 'Internship',
  'freelance': 'Freelance',
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  const now = new Date()
  const diff = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24))
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  return `${diff}d ago`
}

function PostJobModal({ onClose }: { onClose: () => void }) {
  const [type, setType] = useState<'seeking' | 'hiring'>('seeking')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Engineering')
  const [employmentType, setEmploymentType] = useState('full-time')
  const [location, setLocation] = useState('')
  const [salary, setSalary] = useState('')

  const handleSubmit = () => {
    if (!title.trim() || !description.trim()) return
    const newJob: JobPost = {
      id: `job_new_${Date.now()}`,
      userId: currentUser.id,
      userName: `${currentUser.firstName} ${currentUser.lastName}`,
      userAvatar: currentUser.avatar,
      type,
      title: title.trim(),
      description: description.trim(),
      location: location.trim() || undefined,
      salary: salary.trim() || undefined,
      employmentType: employmentType as JobPost['employmentType'],
      category,
      createdAt: new Date().toISOString(),
      applications: 0,
    }
    jobPosts.unshift(newJob)
    onClose()
  }

  return (
    <Modal onClose={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-lg mx-auto overflow-hidden shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Briefcase size={18} className="text-blue-600" />
            Post a Job
          </h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100"><X size={20} className="text-gray-500" /></button>
        </div>
        <div className="p-5 space-y-4">
          <div className="flex gap-2">
            <button onClick={() => setType('seeking')} className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${type === 'seeking' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>I'm Looking for Work</button>
            <button onClick={() => setType('hiring')} className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${type === 'hiring' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>I'm Hiring</button>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-600 mb-1 block">{type === 'seeking' ? 'Job Title / Role' : 'Job Title'}</label>
            <input type="text" placeholder={type === 'seeking' ? 'e.g. Looking for Frontend Developer Role' : 'e.g. Hiring: Senior React Developer'}
              className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm focus:border-blue-500 focus:outline-none"
              value={title} onChange={e => setTitle(e.target.value)} />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-600 mb-1 block">Description</label>
            <textarea placeholder="Describe the role, requirements, or what you're looking for..."
              className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm focus:border-blue-500 focus:outline-none min-h-[100px] resize-none"
              value={description} onChange={e => setDescription(e.target.value)} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">Category</label>
              <select value={category} onChange={e => setCategory(e.target.value)}
                className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm focus:border-blue-500 focus:outline-none bg-white">
                {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">Employment Type</label>
              <select value={employmentType} onChange={e => setEmploymentType(e.target.value)}
                className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm focus:border-blue-500 focus:outline-none bg-white">
                {Object.entries(employmentTypeLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">Location</label>
              <input type="text" placeholder="e.g. San Francisco, CA"
                className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm focus:border-blue-500 focus:outline-none"
                value={location} onChange={e => setLocation(e.target.value)} />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">{type === 'seeking' ? 'Expected Salary' : 'Salary / Rate'}</label>
              <input type="text" placeholder="e.g. $80k - $120k"
                className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm focus:border-blue-500 focus:outline-none"
                value={salary} onChange={e => setSalary(e.target.value)} />
            </div>
          </div>

          <button onClick={handleSubmit} disabled={!title.trim() || !description.trim()}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
            <Send size={16} />
            Post Job
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default function JobBoard() {
  const [showPostModal, setShowPostModal] = useState(false)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeType, setActiveType] = useState('All')

  const filtered = jobPosts.filter(j => {
    if (activeCategory !== 'All' && j.category !== activeCategory) return false
    if (activeType !== 'All' && j.type !== activeType) return false
    if (search) {
      const q = search.toLowerCase()
      if (!j.title.toLowerCase().includes(q) && !j.description.toLowerCase().includes(q)) return false
    }
    return true
  })

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Briefcase size={22} className="text-blue-600" />
            <h1 className="text-xl font-bold text-gray-800">Job Board</h1>
          </div>
          <button onClick={() => setShowPostModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1.5 hover:bg-blue-700 transition-all shadow-sm">
            <Plus size={16} />
            Post a Job
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search jobs..."
              className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-9 pr-4 text-sm focus:border-blue-500 focus:outline-none"
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              <select value={activeType} onChange={e => setActiveType(e.target.value)}
                className="bg-white border border-gray-200 rounded-xl py-2.5 pl-9 pr-8 text-sm focus:border-blue-500 focus:outline-none appearance-none">
                <option value="All">All Types</option>
                <option value="seeking">Seeking Work</option>
                <option value="hiring">Hiring</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Category pills */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${activeCategory === cat ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 mb-4 text-xs text-gray-500">
          <span className="flex items-center gap-1"><Briefcase size={14} /> {jobPosts.length} total jobs</span>
          <span className="flex items-center gap-1"><UserCheck size={14} /> {jobPosts.filter(j => j.type === 'seeking').length} seeking</span>
          <span className="flex items-center gap-1"><Building size={14} /> {jobPosts.filter(j => j.type === 'hiring').length} hiring</span>
        </div>

        {/* Job list */}
        <div className="space-y-4">
          {filtered.map(job => (
            <div key={job.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <Avatar src={job.userAvatar} name={job.userName} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-gray-800 text-base">{job.title}</h3>
                      <p className="text-sm text-gray-500 mt-0.5">
                        {job.userName} · <span className={`font-semibold ${job.type === 'hiring' ? 'text-green-600' : 'text-blue-600'}`}>{job.type === 'hiring' ? 'Hiring' : 'Seeking Work'}</span>
                      </p>
                    </div>
                    <span className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${job.type === 'hiring' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                      {employmentTypeLabels[job.employmentType || 'full-time']}
                    </span>
                  </div>

                  <p className="text-sm text-gray-700 mt-2 leading-relaxed line-clamp-2">{job.description}</p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-xs text-gray-500">
                    {job.location && <span className="flex items-center gap-1"><MapPin size={13} /> {job.location}</span>}
                    {job.salary && <span className="flex items-center gap-1"><DollarSign size={13} /> {job.salary}</span>}
                    <span className="flex items-center gap-1"><Clock size={13} /> {formatDate(job.createdAt)}</span>
                    <span className="flex items-center gap-1"><Users size={13} /> {job.applications} applicants</span>
                  </div>

                  <div className="flex items-center gap-2 mt-3">
                    <button className="bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full hover:bg-blue-700 transition-colors">
                      {job.type === 'hiring' ? 'Apply Now' : 'Message'}
                    </button>
                    <button className="text-gray-500 text-xs font-semibold px-4 py-1.5 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors">
                      Save
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Briefcase size={48} className="mx-auto text-gray-300 mb-3" />
            <p className="text-gray-500 font-semibold">No jobs found</p>
            <p className="text-gray-400 text-sm mt-1">Try changing the filters or search term</p>
          </div>
        )}
      </div>

      {showPostModal && <PostJobModal onClose={() => setShowPostModal(false)} />}
    </div>
  )
}
