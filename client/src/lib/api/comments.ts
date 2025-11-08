import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api/client'

interface Comment {
  _id: string
  content: string
  author: {
    _id: string
    username: string
    profile: {
      displayName: string
      avatar?: string
    }
  }
  post: string
  parent?: string
  isDeleted: boolean
  createdAt: string
  updatedAt: string
  replies?: Comment[]
}

interface CommentsResponse {
  comments: Comment[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

interface CommentResponse {
  message: string
  comment: Comment
}

interface CreateCommentData {
  content: string
  parentId?: string
}

interface UpdateCommentData {
  content: string
}

// Get comments for a post
export function useComments(postId: string, page: number = 1, limit: number = 20) {
  return useQuery({
    queryKey: ['posts', postId, 'comments', { page, limit }],
    queryFn: () => api.get<CommentsResponse>(`/posts/${postId}/comments?page=${page}&limit=${limit}`),
    enabled: !!postId,
  })
}

// Create comment
export function useCreateComment(postId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateCommentData) =>
      api.post<CommentResponse>(`/posts/${postId}/comments`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts', postId, 'comments'] })
      queryClient.invalidateQueries({ queryKey: ['posts', postId] })
    },
  })
}

// Update comment
export function useUpdateComment(commentId: string, postId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: UpdateCommentData) =>
      api.patch<CommentResponse>(`/comments/${commentId}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts', postId, 'comments'] })
    },
  })
}

// Delete comment
export function useDeleteComment(commentId: string, postId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => api.delete(`/comments/${commentId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts', postId, 'comments'] })
      queryClient.invalidateQueries({ queryKey: ['posts', postId] })
    },
  })
}
