import { Search } from 'lucide-react'

interface SearchBarProps {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  className?: string
}

export default function SearchBar({ placeholder = 'Search Connect', value, onChange, className = '' }: SearchBarProps) {
  return (
    <div className={`relative ${className}`}>
      <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={e => onChange?.(e.target.value)}
        className="w-full bg-gray-100 rounded-full py-2 pl-10 pr-4 text-sm placeholder-gray-500 focus:bg-gray-50 focus:ring-1 focus:ring-blue-500 transition-colors"
      />
    </div>
  )
}
