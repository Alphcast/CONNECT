import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Plus } from 'lucide-react'
import MainLayout from '../components/layout/MainLayout'
import MarketplaceCard from '../components/marketplace/MarketplaceCard'
import CreateListingModal from '../components/marketplace/CreateListingModal'
import { marketplaceItems } from '../data/mockData'

const categories = ['All', 'Electronics', 'Furniture', 'Clothing', 'Sports', 'Musical Instruments', 'Vehicles', 'Books', 'Toys']

export default function MarketplacePage() {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [showSell, setShowSell] = useState(false)
  const [items, setItems] = useState(marketplaceItems)

  const filtered = items.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleCreateListing = (data: { title: string; price: number; category: string; condition: string; description: string; location: string }) => {
    const newItem = {
      id: `item_${Date.now()}`,
      title: data.title,
      price: data.price,
      currency: '$',
      location: data.location || 'San Francisco, CA',
      imageUrl: '',
      sellerName: 'You',
      sellerAvatar: '',
      createdAt: new Date().toISOString().split('T')[0],
      category: data.category,
      condition: data.condition as any,
      description: data.description,
    }
    setItems(prev => [newItem, ...prev])
  }

  return (
    <MainLayout>
      <div className="max-w-[900px] mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Marketplace</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setShowSell(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-semibold hover:bg-blue-700"
            >
              <Plus size={18} /> Sell
            </button>
          </div>
        </div>

        <div className="relative mb-4">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search Marketplace"
            className="w-full bg-gray-100 rounded-full py-2.5 pl-10 pr-4 text-sm focus:bg-gray-50 focus:ring-1 focus:ring-blue-500"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap ${activeCategory === cat ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <h3 className="text-lg font-bold mb-3">
          {activeCategory === 'All' ? "Today's Picks" : activeCategory}
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map(item => (
            <div key={item.id} onClick={() => navigate(`/marketplace/${item.id}`)} className="cursor-pointer">
              <MarketplaceCard item={item} />
            </div>
          ))}
        </div>
      </div>

      {showSell && <CreateListingModal onClose={() => setShowSell(false)} onCreate={handleCreateListing} />}
    </MainLayout>
  )
}
