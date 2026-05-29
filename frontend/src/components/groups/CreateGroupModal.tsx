import { useState } from 'react'
import { X, Globe, Lock, Users } from 'lucide-react'
import Button from '../common/Button'

interface CreateGroupModalProps {
  onClose: () => void
  onCreate: (data: { name: string; description: string; privacy: 'public' | 'private' | 'closed' }) => void
}

export default function CreateGroupModal({ onClose, onCreate }: CreateGroupModalProps) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [privacy, setPrivacy] = useState<'public' | 'private' | 'closed'>('public')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    onCreate({ name: name.trim(), description: description.trim(), privacy })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold">Create Group</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100"><X size={24} className="text-gray-500" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Group Name</label>
            <input
              type="text"
              placeholder="Enter group name"
              className="w-full px-4 py-2.5 bg-gray-100 border border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              value={name}
              onChange={e => setName(e.target.value)}
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description (optional)</label>
            <textarea
              placeholder="Describe what your group is about"
              className="w-full px-4 py-2.5 bg-gray-100 border border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Privacy</label>
            <div className="space-y-2">
              {[
                { value: 'public' as const, label: 'Public', desc: 'Anyone can see who\'s in the group and what they post', icon: Globe },
                { value: 'private' as const, label: 'Private', desc: 'Anyone can find the group but only members can see posts', icon: Lock },
                { value: 'closed' as const, label: 'Closed', desc: 'Only members can find the group and see posts', icon: Users },
              ].map(opt => {
                const Icon = opt.icon
                const isSelected = privacy === opt.value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setPrivacy(opt.value)}
                    className={`w-full flex items-start gap-3 p-3 rounded-lg border transition-colors text-left ${isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:bg-gray-50'}`}
                  >
                    <div className={`p-2 rounded-full ${isSelected ? 'bg-blue-100' : 'bg-gray-100'}`}>
                      <Icon size={18} className={isSelected ? 'text-blue-600' : 'text-gray-500'} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{opt.label}</p>
                      <p className="text-xs text-gray-500">{opt.desc}</p>
                    </div>
                    <input type="radio" checked={isSelected} readOnly className="ml-auto mt-1 accent-blue-600" />
                  </button>
                )
              })}
            </div>
          </div>
          <Button type="submit" fullWidth disabled={!name.trim()}>
            Create Group
          </Button>
        </form>
      </div>
    </div>
  )
}
