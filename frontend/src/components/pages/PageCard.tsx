import type { BusinessPage } from '../../types'
import Avatar from '../common/Avatar'
import Button from '../common/Button'
import { formatCount } from '../../utils/formatters'
import { ThumbsUp } from 'lucide-react'

interface PageCardProps {
  page: BusinessPage
  onLikeToggle: (id: string) => void
}

export default function PageCard({ page, onLikeToggle }: PageCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
      <div className="h-24 bg-gradient-to-r from-blue-400 to-purple-500" />
      <div className="px-4 pb-4 -mt-8 text-center">
        <div className="border-4 border-white rounded-full inline-block">
          <Avatar src={page.avatar} name={page.name} size="lg" />
        </div>
        <h3 className="font-bold text-sm mt-2">{page.name}</h3>
        <p className="text-xs text-gray-500">{page.category}</p>
        <div className="flex items-center justify-center gap-1 text-xs text-gray-500 mt-1">
          <ThumbsUp size={12} />
          <span>{formatCount(page.likes)} likes</span>
        </div>
        <p className="text-xs text-gray-500">{formatCount(page.followers)} followers</p>
        <Button
          variant={page.isLiked ? 'secondary' : 'primary'}
          fullWidth
          size="sm"
          className="mt-3"
          onClick={e => { e.stopPropagation(); onLikeToggle(page.id) }}
        >
          {page.isLiked ? 'Liked' : 'Like Page'}
        </Button>
      </div>
    </div>
  )
}
