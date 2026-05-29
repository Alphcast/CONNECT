import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Users, Plus } from 'lucide-react'
import MainLayout from '../components/layout/MainLayout'
import GroupCard from '../components/groups/GroupCard'
import CreateGroupModal from '../components/groups/CreateGroupModal'
import { groups } from '../data/mockData'

const tabs = ['Your Groups', 'Discover', 'Recommended']

export default function GroupsPage() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('Discover')
  const [search, setSearch] = useState('')
  const [showCreate, setShowCreate] = useState(false)
  const [allGroups, setAllGroups] = useState(groups)

  const filtered = allGroups.filter(g => {
    const matchesSearch = g.name.toLowerCase().includes(search.toLowerCase())
    if (activeTab === 'Your Groups') return g.isJoined && matchesSearch
    return matchesSearch
  })

  const handleCreate = (data: { name: string; description: string; privacy: 'public' | 'private' | 'closed' }) => {
    const newGroup = {
      id: `group_${Date.now()}`,
      name: data.name,
      description: data.description,
      privacy: data.privacy,
      coverPhoto: '',
      avatar: '',
      memberCount: 1,
      isJoined: true,
      recentPosts: 0,
    }
    setAllGroups(prev => [newGroup, ...prev])
  }

  const handleJoinToggle = (groupId: string) => {
    setAllGroups(prev => prev.map(g =>
      g.id === groupId ? { ...g, isJoined: !g.isJoined, memberCount: g.isJoined ? g.memberCount - 1 : g.memberCount + 1 } : g
    ))
  }

  return (
    <MainLayout>
      <div className="max-w-[900px] mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Groups</h1>
          <button
            onClick={() => setShowCreate(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-semibold hover:bg-blue-700"
          >
            <Plus size={18} /> Create New Group
          </button>
        </div>

        <div className="flex gap-2 mb-4">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-sm font-semibold ${activeTab === tab ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative mb-4">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search groups"
            className="w-full bg-gray-100 rounded-full py-2.5 pl-10 pr-4 text-sm"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(group => (
            <div key={group.id} onClick={() => navigate(`/groups/${group.id}`)} className="cursor-pointer">
              <GroupCard group={group} />
            </div>
          ))}
        </div>
      </div>

      {showCreate && <CreateGroupModal onClose={() => setShowCreate(false)} onCreate={handleCreate} />}
    </MainLayout>
  )
}
