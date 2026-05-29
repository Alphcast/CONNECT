import { useState } from 'react'
import { Search, Plus, ThumbsUp } from 'lucide-react'
import MainLayout from '../components/layout/MainLayout'
import Card from '../components/common/Card'
import PageCard from '../components/pages/PageCard'
import CreatePageModal from '../components/pages/CreatePageModal'
import { businessPages } from '../data/mockData'

const filters = ['Your Pages', 'Liked Pages', 'Discover', 'Recommended']

export default function PagesPage() {
  const [activeFilter, setActiveFilter] = useState('Discover')
  const [search, setSearch] = useState('')
  const [showCreate, setShowCreate] = useState(false)
  const [pages, setPages] = useState(businessPages)

  const handleLikeToggle = (pageId: string) => {
    setPages(prev => prev.map(p =>
      p.id === pageId ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 } : p
    ))
  }

  const filtered = pages.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
    if (activeFilter === 'Liked Pages') return p.isLiked && matchesSearch
    if (activeFilter === 'Your Pages') return false
    return matchesSearch
  })

  return (
    <MainLayout>
      <div className="max-w-[900px] mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Pages</h1>
          <button
            onClick={() => setShowCreate(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-semibold hover:bg-blue-700"
          >
            <Plus size={18} /> Create Page
          </button>
        </div>

        <div className="flex gap-2 mb-4 overflow-x-auto">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap ${activeFilter === f ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="relative mb-4">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search pages"
            className="w-full bg-gray-100 rounded-full py-2.5 pl-10 pr-4 text-sm"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map(page => (
            <PageCard
              key={page.id}
              page={page}
              onLikeToggle={handleLikeToggle}
            />
          ))}
        </div>
      </div>

      {showCreate && <CreatePageModal onClose={() => setShowCreate(false)} />}
    </MainLayout>
  )
}
