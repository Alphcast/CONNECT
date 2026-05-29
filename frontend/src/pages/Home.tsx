import { useState, useEffect } from 'react'
import { ChevronUp, RefreshCw } from 'lucide-react'
import MainLayout from '../components/layout/MainLayout'
import Stories from '../components/stories/Stories'
import CreatePost from '../components/feed/CreatePost'
import Post from '../components/feed/Post'
import FeedSidebar from '../components/feed/FeedSidebar'
import { posts } from '../data/mockData'

export default function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [showNewPosts, setShowNewPosts] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setShowScrollTop(scrollY > 600)
      setShowNewPosts(scrollY > 200)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <MainLayout showRightSidebar={false}>
      <div className="flex gap-4">
        <div className="w-[280px] flex-shrink-0 hidden xl:block">
          <div className="fixed w-[280px] top-20 overflow-y-auto max-h-[calc(100vh-80px)] pb-8">
            <FeedSidebar />
          </div>
        </div>

        <div className="flex-1 min-w-0 max-w-[680px] mx-auto relative">
          {/* New Posts floating button */}
          {showNewPosts && (
            <button
              onClick={scrollToTop}
              className="fixed top-20 left-1/2 -translate-x-1/2 z-30 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg text-sm font-semibold flex items-center gap-2 hover:bg-blue-700 transition-all animate-bounce"
            >
              <RefreshCw size={16} />
              New Posts
            </button>
          )}

          <Stories />
          <CreatePost />
          <div className="space-y-4">
            {posts.map(post => (
              <Post key={post.id} post={post} />
            ))}
          </div>

          {/* Scroll to top button */}
          {showScrollTop && (
            <button
              onClick={scrollToTop}
              className="fixed bottom-20 right-6 z-30 bg-white text-gray-600 p-3 rounded-full shadow-lg border border-gray-200 hover:bg-gray-50 transition-all lg:bottom-6"
            >
              <ChevronUp size={22} />
            </button>
          )}
        </div>
      </div>
    </MainLayout>
  )
}
