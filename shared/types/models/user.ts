// User Types
export interface User {
  _id: string
  username: string
  email: string
  role: 'user' | 'admin' | 'moderator'
  profile: UserProfile
  stats: UserStats
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface UserProfile {
  displayName: string
  avatar?: string
  bio?: string
  website?: string
}

export interface UserStats {
  postCount: number
  commentCount: number
  totalLikes: number
}
