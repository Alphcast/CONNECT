import { MapPin, Clock, Tag, ChevronLeft, Share2, Heart, MessageCircle } from 'lucide-react'
import type { MarketplaceItem } from '../../types'
import Avatar from '../common/Avatar'
import Button from '../common/Button'
import { formatCount } from '../../utils/formatters'

interface ItemDetailCardProps {
  item: MarketplaceItem
  onBack: () => void
  onContact: () => void
}

export default function ItemDetailCard({ item, onBack, onContact }: ItemDetailCardProps) {
  const conditionLabels: Record<string, string> = {
    'new': 'New',
    'used-like-new': 'Like New',
    'used-good': 'Good',
    'used-fair': 'Fair',
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-4">
        <ChevronLeft size={18} /> Back to Marketplace
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Image */}
        <div className="lg:col-span-3">
          <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl aspect-square flex items-center justify-center">
            <svg className="w-24 h-24 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-xl shadow-sm p-5 space-y-4">
            <div>
              <p className="text-3xl font-bold">{item.currency}{item.price}</p>
              <h1 className="text-lg font-bold mt-1">{item.title}</h1>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <MapPin size={16} />
              <span>{item.location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Clock size={16} />
              <span>Listed {item.createdAt}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Tag size={16} />
              <span>Condition: {conditionLabels[item.condition] || item.condition}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
              <span>{item.category}</span>
            </div>

            <p className="text-sm text-gray-700 leading-relaxed">{item.description}</p>

            <Button fullWidth size="lg" onClick={onContact}>
              <MessageCircle size={18} /> Contact Seller
            </Button>

            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border border-gray-200 text-sm font-semibold hover:bg-gray-50">
                <Heart size={16} /> Save
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border border-gray-200 text-sm font-semibold hover:bg-gray-50">
                <Share2 size={16} /> Share
              </button>
            </div>
          </div>

          {/* Seller Card */}
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h3 className="text-sm font-semibold text-gray-500 mb-3">Seller</h3>
            <div className="flex items-center gap-3">
              <Avatar src={item.sellerAvatar} name={item.sellerName} size="lg" />
              <div>
                <p className="font-semibold text-sm hover:underline cursor-pointer">{item.sellerName}</p>
                <p className="text-xs text-gray-500">Member since 2023</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
