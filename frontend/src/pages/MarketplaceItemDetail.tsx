import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import ItemDetailCard from '../components/marketplace/ItemDetailCard'
import { marketplaceItems } from '../data/mockData'

export default function MarketplaceItemDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [showContact, setShowContact] = useState(false)

  const item = marketplaceItems.find(i => i.id === id)

  if (!item) {
    return (
      <MainLayout>
        <div className="text-center py-20">
          <p className="text-lg text-gray-500">Item not found</p>
          <button onClick={() => navigate('/marketplace')} className="text-blue-600 hover:underline mt-2">Back to Marketplace</button>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <ItemDetailCard
        item={item}
        onBack={() => navigate('/marketplace')}
        onContact={() => setShowContact(true)}
      />

      {/* Contact Seller Modal */}
      {showContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setShowContact(false)}>
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm mx-4 p-6" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold mb-4">Contact Seller</h3>
            <p className="text-sm text-gray-600 mb-4">
              Send a message to {item.sellerName} about "{item.title}"
            </p>
            <textarea
              className="w-full px-4 py-2.5 bg-gray-100 border border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
              rows={4}
              placeholder={`Hi, I'm interested in "${item.title}" for ${item.currency}${item.price}. Is it still available?`}
            />
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setShowContact(false)}
                className="flex-1 px-4 py-2 bg-gray-100 rounded-lg text-sm font-semibold hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowContact(false)}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  )
}
