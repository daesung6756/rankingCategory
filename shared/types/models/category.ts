// Category Types
export interface Category {
  _id: string
  name: string
  slug: string
  description: string
  scoringCriteria: ScoringCriteria[]
  metadata: CategoryMetadata
  order: number
  isActive: boolean
  postCount: number
  createdAt: Date
  updatedAt: Date
}

export interface ScoringCriteria {
  criteriaId: string
  name: string
  description: string
  weight: number
  maxScore: number
  minScore: number
}

export interface CategoryMetadata {
  icon?: string
  color?: string
  coverImage?: string
}
