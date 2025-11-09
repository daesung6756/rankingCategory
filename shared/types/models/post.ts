// Post Types
export interface Post {
  _id: string
  category: string
  author: string
  title: string
  content: string
  images: PostImage[]
  scores: Record<string, number>
  calculatedScore: number
  viewsCount: number
  likesCount: number
  commentsCount: number
  status: 'draft' | 'published' | 'archived'
  tags: string[]
  createdAt: Date
  updatedAt: Date
}

export interface PostImage {
  url: string
  alt?: string
  order: number
}

// Legacy types for backward compatibility
export interface CalculatedScore {
  totalScore: number
  rank: number
  lastCalculated: Date
}

export interface PostStats {
  views: number
  likes: number
  commentCount: number
  bookmarkCount: number
}

// Post with populated fields
export interface PostWithRelations extends Omit<Post, 'author' | 'category'> {
  author: {
    _id: string
    username: string
    profile: {
      displayName: string
      avatar?: string
    }
  }
  category: {
    _id: string
    name: string
    slug: string
  }
}
