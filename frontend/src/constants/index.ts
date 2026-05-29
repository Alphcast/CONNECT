export const APP_NAME = 'Connect'
export const BASE_URL = 'http://localhost:3000/api'

export const NAV_ITEMS = [
  { label: 'Home', path: '/', icon: 'Home' },
  { label: 'Watch', path: '/watch', icon: 'Play' },
  { label: 'Marketplace', path: '/marketplace', icon: 'Store' },
  { label: 'Groups', path: '/groups', icon: 'Users' },
  { label: 'Gaming', path: '/gaming', icon: 'Gamepad2' },
] as const

export const PRIVACY_OPTIONS = [
  { value: 'public', label: 'Public', icon: 'Globe' },
  { value: 'friends', label: 'Friends', icon: 'Users' },
  { value: 'onlyme', label: 'Only me', icon: 'Lock' },
] as const

export const REACTION_ICONS: Record<string, string> = {
  like: '👍',
  love: '❤️',
  care: '🥰',
  haha: '😂',
  wow: '😮',
  sad: '😢',
  angry: '😡',
}

export const REACTION_COLORS: Record<string, string> = {
  like: 'text-blue-500',
  love: 'text-red-500',
  care: 'text-yellow-500',
  haha: 'text-yellow-500',
  wow: 'text-yellow-500',
  sad: 'text-yellow-500',
  angry: 'text-orange-600',
}

export const EMOJI_LIST = ['👍', '❤️', '🥰', '😂', '😮', '😢', '😡']

export const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'custom', label: 'Custom' },
]

export const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]
