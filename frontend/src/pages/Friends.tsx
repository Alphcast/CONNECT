import { useState } from 'react'
import { UserPlus, Users, Search, Gift } from 'lucide-react'
import MainLayout from '../components/layout/MainLayout'
import Card from '../components/common/Card'
import Avatar from '../components/common/Avatar'
import Button from '../components/common/Button'
import FriendRequestItem from '../components/friends/FriendRequest'
import Birthdays from '../components/friends/Birthdays'
import { friendRequests, friendSuggestions, users, getTodayBirthdays } from '../data/mockData'

type Tab = 'suggestions' | 'requests' | 'all'

export default function FriendsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('suggestions')
  const [requests, setRequests] = useState(friendRequests)
  const [search, setSearch] = useState('')
  const [suggestions, setSuggestions] = useState(friendSuggestions)
  const [friendList, setFriendList] = useState(users.filter(u => u.id !== 'user_1'))

  const filteredFriends = friendList.filter(u =>
    `${u.firstName} ${u.lastName}`.toLowerCase().includes(search.toLowerCase())
  )

  const handleAccept = (id: string) => {
    setRequests(prev => prev.filter(r => r.id !== id))
  }

  const handleDecline = (id: string) => {
    setRequests(prev => prev.filter(r => r.id !== id))
  }

  const handleAddFriend = (id: string) => {
    setSuggestions(prev => prev.filter(s => s.id !== id))
  }

  return (
    <MainLayout>
      <div className="max-w-[900px] mx-auto">
        {/* Birthdays section at top */}
        <Birthdays />

        <Card className="overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <h1 className="text-2xl font-bold">Friends</h1>
            <div className="flex items-center gap-1 mt-2 overflow-x-auto">
              <button
                onClick={() => setActiveTab('suggestions')}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${activeTab === 'suggestions' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                Suggestions
              </button>
              <button
                onClick={() => setActiveTab('requests')}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors relative ${activeTab === 'requests' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                Friend Requests
                {requests.length > 0 && (
                  <span className="ml-1 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{requests.length}</span>
                )}
              </button>
              <button
                onClick={() => setActiveTab('all')}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${activeTab === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                All Friends
              </button>
            </div>
          </div>

          {/* Search (All Friends tab) */}
          {activeTab === 'all' && (
            <div className="p-4 border-b border-gray-200">
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search friends"
                  className="w-full bg-gray-100 rounded-full py-2 pl-10 pr-4 text-sm"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Content */}
          <div className="p-4">
            {activeTab === 'suggestions' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {suggestions.map(suggestion => (
                  <div key={suggestion.id} className="border border-gray-200 rounded-lg p-4 text-center hover:shadow-sm transition-shadow">
                    <Avatar src={suggestion.avatar} name={suggestion.name} size="xl" className="mx-auto" />
                    <p className="font-semibold text-sm mt-2">{suggestion.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{suggestion.mutualFriends} mutual friends</p>
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" fullWidth onClick={() => handleAddFriend(suggestion.id)}>Add Friend</Button>
                      <Button size="sm" variant="secondary" fullWidth>Remove</Button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'requests' && (
              <div>
                {requests.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <UserPlus size={48} className="mx-auto mb-3 text-gray-300" />
                    <p>No pending friend requests</p>
                    <p className="text-xs mt-1">When someone sends you a friend request, it will appear here.</p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    {requests.map(request => (
                      <FriendRequestItem
                        key={request.id}
                        request={request}
                        onAccept={handleAccept}
                        onDecline={handleDecline}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'all' && (
              <div>
                {filteredFriends.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Users size={48} className="mx-auto mb-3 text-gray-300" />
                    <p>No friends found</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {filteredFriends.map(friend => (
                      <div key={friend.id} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer border border-transparent hover:border-gray-200 transition-all">
                        <Avatar src={friend.avatar} name={`${friend.firstName} ${friend.lastName}`} size="lg" />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm truncate">{friend.firstName} {friend.lastName}</p>
                          <p className="text-xs text-gray-500">{friend.mutualFriends || 0} mutual friends</p>
                          {friend.location && (
                            <p className="text-xs text-gray-400 truncate">{friend.location}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </Card>
      </div>
    </MainLayout>
  )
}
