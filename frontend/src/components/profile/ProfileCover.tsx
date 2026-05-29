import { Camera } from 'lucide-react'
import Avatar from '../common/Avatar'
import Button from '../common/Button'
import type { User } from '../../types'

interface ProfileCoverProps {
  user: User
  isOwnProfile: boolean
}

export default function ProfileCover({ user, isOwnProfile }: ProfileCoverProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      {/* Cover Photo */}
      <div className="relative h-[350px] bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600">
        {user.coverPhoto && (
          <img src={user.coverPhoto} alt="" className="w-full h-full object-cover" />
        )}
        {isOwnProfile && (
          <button className="absolute bottom-4 right-4 bg-white/90 hover:bg-white px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-2 shadow-sm">
            <Camera size={16} />
            Edit Cover Photo
          </button>
        )}
      </div>

      {/* Profile Info */}
      <div className="relative px-8 pb-4">
        <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 -mt-16 sm:-mt-20">
          <div className="border-4 border-white rounded-full shadow-md">
            <Avatar src={user.avatar} name={`${user.firstName} ${user.lastName}`} size="2xl" />
          </div>
          <div className="flex-1 text-center sm:text-left mt-2 sm:mt-0 sm:pb-1">
            <h1 className="text-2xl font-bold">{user.firstName} {user.lastName}</h1>
            <p className="text-sm text-gray-500">{user.friends} friends</p>
          </div>
          <div className="flex gap-2 pb-1">
            {isOwnProfile ? (
              <>
                <Button variant="primary" size="md">
                  Add to Story
                </Button>
                <Button variant="secondary" size="md">
                  Edit Profile
                </Button>
              </>
            ) : (
              <>
                <Button variant="primary" size="md">
                  Add Friend
                </Button>
                <Button variant="secondary" size="md">
                  Message
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Bio */}
        {user.bio && (
          <p className="text-center sm:text-left text-sm text-gray-600 mt-3">{user.bio}</p>
        )}
      </div>

      {/* Tabs */}
      <div className="border-t border-gray-200 px-8">
        <div className="flex gap-1 -mb-px overflow-x-auto">
          {['Posts', 'About', 'Friends', 'Photos', 'Videos', 'More'].map(tab => (
            <button
              key={tab}
              className={`px-4 py-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors ${tab === 'Posts' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-t'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
