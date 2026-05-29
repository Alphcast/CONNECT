import { useState } from 'react'
import { MapPin, Globe, Mail, Phone, ThumbsUp, Share2, MoreHorizontal, Bell, BellOff, Star } from 'lucide-react'
import type { BusinessPage } from '../../types'
import Avatar from '../common/Avatar'
import Button from '../common/Button'
import { formatCount } from '../../utils/formatters'

interface PageHeaderProps {
  page: BusinessPage
  onLikeToggle: () => void
  onFollowToggle: () => void
}

export default function PageHeader({ page, onLikeToggle, onFollowToggle }: PageHeaderProps) {
  const [notifications, setNotifications] = useState(false)

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="h-48 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600" />
      <div className="px-6 pb-4 -mt-12">
        <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4">
          <div className="border-4 border-white rounded-full shadow-md">
            <Avatar src={page.avatar} name={page.name} size="2xl" />
          </div>
          <div className="flex-1 text-center sm:text-left mt-2 sm:mt-0">
            <h1 className="text-2xl font-bold">{page.name}</h1>
            <p className="text-sm text-gray-500">{page.category}</p>
            <div className="flex items-center justify-center sm:justify-start gap-1 text-sm text-gray-500 mt-1">
              <ThumbsUp size={14} />
              <span>{formatCount(page.likes)} likes</span>
              <span className="mx-1">·</span>
              <span>{formatCount(page.followers)} followers</span>
              {page.rating && (
                <>
                  <span className="mx-1">·</span>
                  <Star size={14} className="text-yellow-500 fill-yellow-500" />
                  <span>{page.rating}</span>
                </>
              )}
            </div>
          </div>
          <div className="flex gap-2 pb-1">
            <button
              onClick={() => setNotifications(!notifications)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              {notifications ? <BellOff size={18} className="text-gray-500" /> : <Bell size={18} className="text-gray-500" />}
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full"><Share2 size={18} className="text-gray-500" /></button>
            <button className="p-2 hover:bg-gray-100 rounded-full"><MoreHorizontal size={18} className="text-gray-500" /></button>
            <Button onClick={onLikeToggle} variant={page.isLiked ? 'secondary' : 'primary'}>
              <ThumbsUp size={16} /> {page.isLiked ? 'Liked' : 'Like'}
            </Button>
          </div>
        </div>

        <p className="text-sm text-gray-600 mt-4 text-center sm:text-left">{page.description}</p>

        {/* Page info */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mt-4 text-xs text-gray-500">
          {page.website && (
            <a href={page.website} target="_blank" className="flex items-center gap-1 hover:underline text-blue-600">
              <Globe size={14} /> Website
            </a>
          )}
          {page.email && (
            <span className="flex items-center gap-1"><Mail size={14} /> {page.email}</span>
          )}
          {page.phone && (
            <span className="flex items-center gap-1"><Phone size={14} /> {page.phone}</span>
          )}
          {page.address && (
            <span className="flex items-center gap-1"><MapPin size={14} /> {page.address}</span>
          )}
        </div>
      </div>
      <div className="border-t border-gray-200 px-6">
        <div className="flex gap-1 -mb-px">
          {['Posts', 'About', 'Photos', 'Reviews', 'Videos', 'More'].map(tab => (
            <button
              key={tab}
              className={`px-4 py-3 text-sm font-semibold border-b-2 whitespace-nowrap ${tab === 'Posts' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
