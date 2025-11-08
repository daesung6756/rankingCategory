import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api/client'
import type { PostWithRelations } from '@/types/models/post'

interface SearchResponse {
  posts: PostWithRelations[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
  query: string
}

interface SearchParams {
  q: string
  category?: string
  page?: number
  limit?: number
}

// Search posts
export function useSearchPosts(params: SearchParams) {
  const queryString = new URLSearchParams(params as any).toString()

  return useQuery({
    queryKey: ['search', params],
    queryFn: () => api.get<SearchResponse>(`/search?${queryString}`),
    enabled: !!params.q,
  })
}
