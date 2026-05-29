import type { ReactNode } from 'react'
import Header from './Header'
import LeftSidebar from './LeftSidebar'
import RightSidebar from './RightSidebar'

interface MainLayoutProps {
  children: ReactNode
  showRightSidebar?: boolean
}

export default function MainLayout({ children, showRightSidebar = true }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="flex pt-14 pb-16 lg:pb-0">
        <LeftSidebar />
        <main className={`flex-1 min-h-screen ${showRightSidebar ? 'xl:mr-[280px]' : ''} lg:ml-[280px]`}>
          <div className="max-w-[680px] mx-auto py-4 px-4">
            {children}
          </div>
        </main>
        {showRightSidebar && <RightSidebar />}
      </div>
    </div>
  )
}
