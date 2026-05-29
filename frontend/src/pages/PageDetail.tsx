import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import PageHeader from '../components/pages/PageHeader'
import PageFeed from '../components/pages/PageFeed'
import Card from '../components/common/Card'
import { businessPages, getPagePosts } from '../data/mockData'

export default function PageDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const page = businessPages.find(p => p.id === id)

  if (!page) {
    return (
      <MainLayout>
        <div className="text-center py-20">
          <p className="text-lg text-gray-500">Page not found</p>
          <button onClick={() => navigate('/pages')} className="text-blue-600 hover:underline mt-2">Back to Pages</button>
        </div>
      </MainLayout>
    )
  }

  const [isLiked, setIsLiked] = useState(page.isLiked)
  const [isFollowed, setIsFollowed] = useState(page.isFollowed)
  const posts = getPagePosts(page.id)

  return (
    <MainLayout>
      <div className="max-w-[940px] mx-auto">
        <PageHeader
          page={{ ...page, isLiked, isFollowed }}
          onLikeToggle={() => setIsLiked(!isLiked)}
          onFollowToggle={() => setIsFollowed(!isFollowed)}
        />

        <div className="flex gap-4 mt-4">
          <div className="w-[360px] flex-shrink-0 hidden md:block space-y-4">
            <Card className="p-4">
              <h3 className="font-bold text-sm mb-3">About</h3>
              <p className="text-sm text-gray-600">{page.description}</p>
              <div className="mt-3 space-y-2 text-sm">
                {page.website && (
                  <a href={page.website} target="_blank" className="flex items-center gap-2 text-blue-600 hover:underline">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                    {page.website.replace('https://', '')}
                  </a>
                )}
                {page.email && (
                  <div className="flex items-center gap-2 text-gray-500">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    {page.email}
                  </div>
                )}
              </div>
            </Card>
          </div>

          <div className="flex-1 min-w-0">
            <PageFeed posts={posts} />
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
