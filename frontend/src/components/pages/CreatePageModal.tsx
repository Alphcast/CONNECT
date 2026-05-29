import { useState } from 'react'
import { X } from 'lucide-react'
import Button from '../common/Button'

interface CreatePageModalProps {
  onClose: () => void
}

const CATEGORIES = [
  'Business or Brand', 'Community', 'Artist or Band', 'Entertainment',
  'Shopping & Retail', 'Sports Team', 'Education', 'Media/News Company',
  'Organization', 'Government Agency',
]

export default function CreatePageModal({ onClose }: CreatePageModalProps) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0])
  const [bio, setBio] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold">Create Page</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100"><X size={24} className="text-gray-500" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Page Name</label>
            <input
              type="text"
              placeholder="Enter your page name"
              className="w-full px-4 py-2.5 bg-gray-100 border border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              value={name}
              onChange={e => setName(e.target.value)}
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              className="w-full px-4 py-2.5 bg-gray-100 border border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500"
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
            <textarea
              placeholder="Describe your page"
              className="w-full px-4 py-2.5 bg-gray-100 border border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
              rows={3}
              value={bio}
              onChange={e => setBio(e.target.value)}
            />
          </div>
          <Button type="submit" fullWidth disabled={!name.trim()}>Create Page</Button>
        </form>
      </div>
    </div>
  )
}
