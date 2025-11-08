// Post Types
export interface Post {
  _id: string
  categoryId: string
  authorId: string
  title: string
  content: string
  excerpt?: string
  images: PostImage[]
  scores: Record<string, number>
  calculatedScore: CalculatedScore
  stats: PostStats
  status: 'draft' | 'published' | 'hidden' | 'deleted'
  tags: string[]
  publishedAt?: Date
  createdAt: Date
  updatedAt: Date
}

export interface PostImage {
  url: string
  alt?: string
  order: number
}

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
export interface PostWithRelations extends Post {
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
