export interface MarketplaceItem {
  id: string
  title: string
  price: number
  currency: string
  location: string
  imageUrl: string
  sellerName: string
  sellerAvatar: string
  createdAt: string
  category: string
  condition: 'new' | 'used-like-new' | 'used-good' | 'used-fair'
  description: string
}
