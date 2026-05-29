import { Star } from 'lucide-react'
import type { ReactNode } from 'react'

interface AuthLayoutProps {
  children: ReactNode
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      <div className="flex-1 flex flex-col justify-center px-8 lg:px-32">
        <div className="max-w-[580px] mx-auto lg:mx-0">
          <div className="mb-6">
            <div className="w-14 h-14 bg-gradient-to-tr from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mb-4 shadow-sm">
              <Star size={28} className="text-white" fill="white" />
            </div>
            <h1 className="text-4xl font-bold text-blue-600 leading-tight">
              Connect helps you connect and share with the people in your life.
            </h1>
          </div>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center px-8">
        {children}
      </div>
    </div>
  )
}
