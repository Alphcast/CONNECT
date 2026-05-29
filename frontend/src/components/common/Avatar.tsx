import { getInitials } from '../../utils/formatters'

interface AvatarProps {
  src?: string
  name: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  isOnline?: boolean
  isStory?: boolean
  className?: string
}

const sizeClasses = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-base',
  lg: 'w-12 h-12 text-lg',
  xl: 'w-16 h-16 text-xl',
  '2xl': 'w-24 h-24 text-2xl',
}

const onlineDotSizes = {
  xs: 'w-2 h-2',
  sm: 'w-2.5 h-2.5',
  md: 'w-3 h-3',
  lg: 'w-3 h-3',
  xl: 'w-3.5 h-3.5',
  '2xl': 'w-4 h-4',
}

export default function Avatar({ src, name, size = 'md', isOnline, isStory, className = '' }: AvatarProps) {
  const initials = getInitials(name.split(' ')[0], name.split(' ')[1])
  const bgColors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-pink-500', 'bg-yellow-500', 'bg-red-500', 'bg-indigo-500', 'bg-teal-500']
  const colorIndex = name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % bgColors.length

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <div className={`${sizeClasses[size]} rounded-full overflow-hidden flex-shrink-0 ${isStory ? 'ring-2 ring-blue-500 ring-offset-2' : ''}`}>
        {src ? (
          <img src={src} alt={name} className="w-full h-full object-cover" />
        ) : (
          <div className={`w-full h-full ${bgColors[colorIndex]} flex items-center justify-center text-white font-semibold`}>
            {initials}
          </div>
        )}
      </div>
      {isOnline && (
        <span className={`absolute bottom-0 right-0 ${onlineDotSizes[size]} bg-green-500 border-2 border-white rounded-full`} />
      )}
    </div>
  )
}
