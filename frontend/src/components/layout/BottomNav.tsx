import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Play, Store, Newspaper, Users, Radio, Plus, Brain } from 'lucide-react'
import MediaUploadModal from '../media/MediaUploadModal'

const navItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/watch', icon: Play, label: 'Watch' },
  { path: '/marketplace', icon: Store, label: 'Marketplace' },
  { path: '/news', icon: Newspaper, label: 'News Feed' },
  { path: '/friends', icon: Users, label: 'Friends' },
  { path: '/live', icon: Radio, label: 'Live' },
  { path: '/ai', icon: Brain, label: 'AI' },
]

export default function BottomNav() {
  const location = useLocation()

  if (location.pathname === '/login') return null
  const [visible, setVisible] = useState(true)
  const lastScrollY = useRef(0)
  const ticking = useRef(false)
  const [showUpload, setShowUpload] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return
      ticking.current = true

      requestAnimationFrame(() => {
        const currentScrollY = window.scrollY
        if (currentScrollY < 10) {
          setVisible(true)
        } else if (currentScrollY < lastScrollY.current) {
          setVisible(true)
        } else if (currentScrollY > lastScrollY.current) {
          setVisible(false)
        }
        lastScrollY.current = currentScrollY
        ticking.current = false
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handler = () => setShowUpload(true)
    window.addEventListener('openUploadModal', handler)
    return () => window.removeEventListener('uploadUploadModal', handler)
  }, [])

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/'
    if (path === '/news') return location.pathname === '/news'
    return location.pathname.startsWith(path)
  }

  return (
    <>
      <nav
        className={`fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-[0_-2px_10px_rgba(0,0,0,0.08)] transition-transform duration-300 ease-in-out lg:hidden ${
          visible ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="flex items-center justify-around h-14 max-w-lg mx-auto px-1">
          {navItems.map(item => {
            const Icon = item.icon
            const active = isActive(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => {
                  if (item.path === '/' || item.path === '/news') {
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                }}
                className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-lg transition-colors relative min-w-[56px] ${
                  active ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon size={22} strokeWidth={active ? 2.5 : 2} />
                <span className="text-[10px] font-semibold leading-tight">{item.label}</span>
                {active && (
                  <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-blue-600 rounded-full" />
                )}
              </Link>
            )
          })}
        </div>
      </nav>

      {/* TikTok-style Upload Button (floating above center of nav) */}
      <button
        onClick={() => setShowUpload(true)}
        className={`fixed z-50 lg:hidden transition-all duration-300 ease-in-out ${
          visible ? 'opacity-100 scale-100' : 'opacity-0 scale-75 pointer-events-none'
        }`}
        style={{
          left: '50%',
          marginLeft: '-22px',
          bottom: 'calc(env(safe-area-inset-bottom, 0px) + 68px)',
        }}
      >
        <div className="relative">
          <div className="w-11 h-11 bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-500 rounded-2xl shadow-lg flex items-center justify-center rotate-45">
            <Plus size={20} className="text-white -rotate-45" />
          </div>
          <div className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-blue-600 border-2 border-white rounded-full flex items-center justify-center">
            <span className="text-[6px] text-white font-bold">HD</span>
          </div>
        </div>
      </button>

      <MediaUploadModal isOpen={showUpload} onClose={() => setShowUpload(false)} />
    </>
  )
}
