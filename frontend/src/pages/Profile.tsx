import { useAuth } from '../context/AuthContext'
import MainLayout from '../components/layout/MainLayout'
import ProfileCover from '../components/profile/ProfileCover'
import ProfileInfo from '../components/profile/ProfileInfo'
import FriendList from '../components/profile/FriendList'
import CreatePost from '../components/feed/CreatePost'
import Post from '../components/feed/Post'
import { getUserPosts, users } from '../data/mockData'

export default function Profile() {
  const { user } = useAuth()
  if (!user) return null

  const userPosts = getUserPosts(user.id)
  const friends = users.filter(u => u.id !== user.id).slice(0, 9).map(u => ({
    id: u.id,
    name: `${u.firstName} ${u.lastName}`,
    avatar: u.avatar,
  }))

  return (
    <MainLayout>
      <div className="max-w-[940px] mx-auto">
        <ProfileCover user={user} isOwnProfile={true} />

        <div className="flex gap-4 mt-4">
          <div className="w-[360px] flex-shrink-0 hidden md:block space-y-4">
            <ProfileInfo user={user} />
            <FriendList friends={friends} totalFriends={user.friends} />
          </div>

          <div className="flex-1 min-w-0">
            <CreatePost />
            <div className="space-y-4">
              {userPosts.map(post => (
                <Post key={post.id} post={post} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
