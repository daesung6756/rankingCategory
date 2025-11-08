import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api/client'
import type { Post, PostWithRelations } from '@/types/models/post'

interface PostsResponse {
  posts: PostWithRelations[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

interface PostResponse {
  post: PostWithRelations
  message?: string
}

interface CreatePostData {
  title: string
  content: string
  categoryId: string
  images?: Array<{
    url: string
    alt?: string
    order: number
  }>
  scores: Record<string, number>
  tags?: string[]
  status?: 'draft' | 'published' | 'archived'
}

interface PostsQueryParams {
  page?: number
  limit?: number
  category?: string
  author?: string
  status?: string
  sortBy?: string
  order?: 'asc' | 'desc'
}

// Get posts list
export function usePosts(params?: PostsQueryParams) {
  const queryString = params
    ? `?${new URLSearchParams(params as any).toString()}`
    : ''

  return useQuery({
    queryKey: ['posts', params],
    queryFn: () => api.get<PostsResponse>(`/posts${queryString}`),
  })
}

// Get single post by ID
export function usePost(id: string) {
  return useQuery({
    queryKey: ['posts', id],
    queryFn: () => api.get<PostResponse>(`/posts/${id}`),
    enabled: !!id,
  })
}

// Create post
export function useCreatePost() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreatePostData) =>
      api.post<PostResponse>('/posts', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    },
  })
}

// Update post
export function useUpdatePost(id: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Partial<CreatePostData>) =>
      api.patch<PostResponse>(`/posts/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
      queryClient.invalidateQueries({ queryKey: ['posts', id] })
    },
  })
}

// Delete post
export function useDeletePost() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => api.delete(`/posts/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    },
  })
}
