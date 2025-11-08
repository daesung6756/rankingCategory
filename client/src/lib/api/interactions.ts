import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api/client'

interface LikeResponse {
  message: string
  isLiked: boolean
  likesCount: number
}

interface LikeStatusResponse {
  isLiked: boolean
}

interface BookmarkResponse {
  message: string
  isBookmarked: boolean
}

interface BookmarkStatusResponse {
  isBookmarked: boolean
}

interface LikesListResponse {
  likes: Array<{
    _id: string
    post: any
    createdAt: string
  }>
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

interface BookmarksListResponse {
  bookmarks: Array<{
    _id: string
    post: any
    createdAt: string
  }>
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Toggle like on a post
export function useToggleLike(postId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => api.post<LikeResponse>(`/posts/${postId}/like`, {}),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts', postId] })
      queryClient.invalidateQueries({ queryKey: ['posts', postId, 'like'] })
      queryClient.invalidateQueries({ queryKey: ['posts'] })
      queryClient.invalidateQueries({ queryKey: ['likes'] })
    },
  })
}

// Get like status for a post
export function useLikeStatus(postId: string) {
  return useQuery({
    queryKey: ['posts', postId, 'like'],
    queryFn: () => api.get<LikeStatusResponse>(`/posts/${postId}/like`),
    enabled: !!postId,
  })
}

// Toggle bookmark on a post
export function useToggleBookmark(postId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => api.post<BookmarkResponse>(`/posts/${postId}/bookmark`, {}),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts', postId] })
      queryClient.invalidateQueries({ queryKey: ['posts', postId, 'bookmark'] })
      queryClient.invalidateQueries({ queryKey: ['bookmarks'] })
    },
  })
}

// Get bookmark status for a post
export function useBookmarkStatus(postId: string) {
  return useQuery({
    queryKey: ['posts', postId, 'bookmark'],
    queryFn: () => api.get<BookmarkStatusResponse>(`/posts/${postId}/bookmark`),
    enabled: !!postId,
  })
}

// Get my liked posts
export function useLikedPosts(page: number = 1, limit: number = 10) {
  return useQuery({
    queryKey: ['likes', { page, limit }],
    queryFn: () => api.get<LikesListResponse>(`/likes?page=${page}&limit=${limit}`),
  })
}

// Get my bookmarked posts
export function useBookmarkedPosts(page: number = 1, limit: number = 10) {
  return useQuery({
    queryKey: ['bookmarks', { page, limit }],
    queryFn: () => api.get<BookmarksListResponse>(`/bookmarks?page=${page}&limit=${limit}`),
  })
}
