import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import GroupHeader from '../components/groups/GroupHeader'
import GroupFeed from '../components/groups/GroupFeed'
import GroupMembers from '../components/groups/GroupMembers'
import Card from '../components/common/Card'
import { groups, getGroupPosts, getGroupMembers } from '../data/mockData'

export default function GroupDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const group = groups.find(g => g.id === id)

  if (!group) {
    return (
      <MainLayout>
        <div className="text-center py-20">
          <p className="text-lg text-gray-500">Group not found</p>
          <button onClick={() => navigate('/groups')} className="text-blue-600 hover:underline mt-2">Back to groups</button>
        </div>
      </MainLayout>
    )
  }

  const [isJoined, setIsJoined] = useState(group.isJoined)
  const posts = getGroupPosts(group.id)
  const members = getGroupMembers(group.id)

  return (
    <MainLayout>
      <div className="max-w-[940px] mx-auto">
        <GroupHeader
          group={{ ...group, isJoined }}
          onToggleJoin={() => setIsJoined(!isJoined)}
        />

        <div className="flex gap-4 mt-4">
          {/* Left sidebar - About & Members */}
          <div className="w-[360px] flex-shrink-0 hidden md:block space-y-4">
            <Card className="p-4">
              <h3 className="font-bold text-sm mb-2">About</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{group.description}</p>
              <div className="mt-3 space-y-2 text-sm text-gray-500">
                <p>• {group.privacy === 'public' ? 'Anyone can join' : group.privacy === 'private' ? 'Private group' : 'Closed group'}</p>
                <p>• Visible to {group.privacy === 'public' ? 'anyone' : 'members only'}</p>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-sm">Members</h3>
                <button className="text-blue-600 text-xs font-semibold hover:underline">See all</button>
              </div>
              <GroupMembers members={members} />
            </Card>
          </div>

          {/* Feed */}
          <div className="flex-1 min-w-0">
            <GroupFeed posts={posts} />
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
