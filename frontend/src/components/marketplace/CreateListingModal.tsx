import { useState } from 'react'
import { X, Image } from 'lucide-react'
import Button from '../common/Button'

interface CreateListingModalProps {
  onClose: () => void
  onCreate: (data: { title: string; price: number; category: string; condition: string; description: string; location: string }) => void
}

const CATEGORIES = ['Electronics', 'Furniture', 'Clothing', 'Sports', 'Musical Instruments', 'Vehicles', 'Books', 'Toys']
const CONDITIONS = [
  { value: 'new', label: 'New' },
  { value: 'used-like-new', label: 'Like New' },
  { value: 'used-good', label: 'Good' },
  { value: 'used-fair', label: 'Fair' },
]

export default function CreateListingModal({ onClose, onCreate }: CreateListingModalProps) {
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0])
  const [condition, setCondition] = useState('used-good')
  const [description, setDescription] = useState('')
  const [location, setLocation] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !price) return
    onCreate({
      title: title.trim(),
      price: parseFloat(price),
      category,
      condition,
      description: description.trim(),
      location: location.trim() || 'San Francisco, CA',
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold">Create New Listing</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100"><X size={24} className="text-gray-500" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <Image size={40} className="mx-auto text-gray-400 mb-2" />
            <p className="text-sm font-semibold text-gray-600">Add Photos</p>
            <p className="text-xs text-gray-400">or drag and drop</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              placeholder="What are you selling?"
              className="w-full px-4 py-2.5 bg-gray-100 border border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                placeholder="0"
                className="w-full px-4 py-2.5 pl-8 bg-gray-100 border border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                value={price}
                onChange={e => setPrice(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Condition</label>
              <select
                className="w-full px-4 py-2.5 bg-gray-100 border border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500"
                value={condition}
                onChange={e => setCondition(e.target.value)}
              >
                {CONDITIONS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              placeholder="Describe the item, condition, reason for selling..."
              className="w-full px-4 py-2.5 bg-gray-100 border border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input
              type="text"
              placeholder="City, State"
              className="w-full px-4 py-2.5 bg-gray-100 border border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              value={location}
              onChange={e => setLocation(e.target.value)}
            />
          </div>

          <Button type="submit" fullWidth disabled={!title.trim() || !price}>
            Publish Listing
          </Button>
        </form>
      </div>
    </div>
  )
}
