import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api/client'
import type { PostWithRelations } from '@/types/models/post'

interface RankingResponse {
  posts: (PostWithRelations & { rank: number })[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

interface RankingQueryParams {
  page?: number
  limit?: number
  category?: string
}

// Get ranking
export function useRanking(params?: RankingQueryParams) {
  const queryString = params
    ? `?${new URLSearchParams(params as any).toString()}`
    : ''

  return useQuery({
    queryKey: ['ranking', params],
    queryFn: () => api.get<RankingResponse>(`/ranking${queryString}`),
  })
}
