import type { MarketplaceItem } from '../../types'

interface MarketplaceCardProps {
  item: MarketplaceItem
}

export default function MarketplaceCard({ item }: MarketplaceCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
      <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
        <svg className="w-12 h-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      <div className="p-3">
        <p className="text-lg font-bold">{item.currency}{item.price}</p>
        <p className="text-sm font-semibold mt-1 leading-tight">{item.title}</p>
        <p className="text-xs text-gray-500 mt-1">{item.location}</p>
      </div>
    </div>
  )
}
