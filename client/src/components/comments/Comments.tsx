'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { Button, Textarea } from '@/components/ui'
import { useComments, useCreateComment, useUpdateComment, useDeleteComment } from '@/lib/api'
import { showError, showSuccess } from '@/lib/toast'
import { formatDistanceToNow } from 'date-fns'
import { ko } from 'date-fns/locale'

interface CommentsProps {
  postId: string
}

export default function Comments({ postId }: CommentsProps) {
  const { data: session } = useSession()
  const [page, setPage] = useState(1)
  const [newComment, setNewComment] = useState('')
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [replyContent, setReplyContent] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editContent, setEditContent] = useState('')

  const { data: commentsData, isLoading } = useComments(postId, page)
  const createCommentMutation = useCreateComment(postId)
  const updateCommentMutation = useUpdateComment(editingId || '', postId)
  const deleteCommentMutation = useDeleteComment('', postId)

  const comments = commentsData?.comments || []
  const pagination = commentsData?.pagination

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!session) {
      showError('로그인이 필요합니다.')
      return
    }

    if (!newComment.trim()) {
      showError('댓글 내용을 입력해주세요.')
      return
    }

    try {
      await createCommentMutation.mutateAsync({
        content: newComment.trim(),
      })
      setNewComment('')
      showSuccess('댓글이 작성되었습니다.')
    } catch (error: any) {
      showError(error.message || '댓글 작성 중 오류가 발생했습니다.')
    }
  }

  const handleSubmitReply = async (parentId: string) => {
    if (!session) {
      showError('로그인이 필요합니다.')
      return
    }

    if (!replyContent.trim()) {
      showError('답글 내용을 입력해주세요.')
      return
    }

    try {
      await createCommentMutation.mutateAsync({
        content: replyContent.trim(),
        parentId,
      })
      setReplyingTo(null)
      setReplyContent('')
      showSuccess('답글이 작성되었습니다.')
    } catch (error: any) {
      showError(error.message || '답글 작성 중 오류가 발생했습니다.')
    }
  }

  const handleEdit = async (commentId: string) => {
    if (!editContent.trim()) {
      showError('댓글 내용을 입력해주세요.')
      return
    }

    try {
      const mutation = useUpdateComment(commentId, postId)
      await mutation.mutateAsync({ content: editContent.trim() })
      setEditingId(null)
      setEditContent('')
      showSuccess('댓글이 수정되었습니다.')
    } catch (error: any) {
      showError(error.message || '댓글 수정 중 오류가 발생했습니다.')
    }
  }

  const handleDelete = async (commentId: string) => {
    if (!confirm('정말로 이 댓글을 삭제하시겠습니까?')) {
      return
    }

    try {
      const mutation = useDeleteComment(commentId, postId)
      await mutation.mutateAsync()
      showSuccess('댓글이 삭제되었습니다.')
    } catch (error: any) {
      showError(error.message || '댓글 삭제 중 오류가 발생했습니다.')
    }
  }

  const renderComment = (comment: any, isReply: boolean = false) => {
    const isAuthor = session?.user?.id === comment.author._id
    const isEditing = editingId === comment._id

    return (
      <div
        key={comment._id}
        className={`${isReply ? 'ml-4 sm:ml-8 md:ml-12 border-l-2 border-gray-200 pl-2 sm:pl-3 md:pl-4' : ''}`}
      >
        <div className="bg-white rounded-lg p-3 sm:p-4 mb-3">
          {/* Author & Time */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs sm:text-sm font-medium">
                {comment.author.profile.displayName[0]}
              </div>
              <div>
                <div className="text-xs sm:text-sm font-medium text-gray-900">
                  {comment.author.profile.displayName}
                </div>
                <div className="text-xs text-gray-500">
                  {formatDistanceToNow(new Date(comment.createdAt), {
                    addSuffix: true,
                    locale: ko,
                  })}
                </div>
              </div>
            </div>
            {isAuthor && !isEditing && (
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setEditingId(comment._id)
                    setEditContent(comment.content)
                  }}
                  className="text-xs text-gray-500 hover:text-gray-700 px-2 py-1"
                >
                  수정
                </button>
                <button
                  onClick={() => handleDelete(comment._id)}
                  className="text-xs text-gray-500 hover:text-red-600 px-2 py-1"
                >
                  삭제
                </button>
              </div>
            )}
          </div>

          {/* Content */}
          {isEditing ? (
            <div className="space-y-2">
              <Textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="text-xs sm:text-sm"
              />
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => handleEdit(comment._id)}
                  disabled={updateCommentMutation.isPending}
                >
                  저장
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    setEditingId(null)
                    setEditContent('')
                  }}
                >
                  취소
                </Button>
              </div>
            </div>
          ) : (
            <>
              <p className="text-xs sm:text-sm text-gray-700 whitespace-pre-wrap mb-2">
                {comment.content}
              </p>
              {!isReply && session && (
                <button
                  onClick={() => setReplyingTo(comment._id)}
                  className="text-xs text-primary-600 hover:text-primary-700 px-2 py-1"
                >
                  답글
                </button>
              )}
            </>
          )}

          {/* Reply Form */}
          {replyingTo === comment._id && (
            <div className="mt-3 space-y-2">
              <Textarea
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="답글을 입력하세요..."
                className="text-sm"
              />
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => handleSubmitReply(comment._id)}
                  disabled={createCommentMutation.isPending}
                >
                  답글 작성
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    setReplyingTo(null)
                    setReplyContent('')
                  }}
                >
                  취소
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Replies */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="space-y-2">
            {comment.replies.map((reply: any) => renderComment(reply, true))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-gray-900">
        댓글 {pagination && `(${pagination.total})`}
      </h3>

      {/* New Comment Form */}
      {session ? (
        <form onSubmit={handleSubmitComment} className="space-y-3">
          <Textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="댓글을 입력하세요..."
            className="min-h-[100px]"
          />
          <div className="flex justify-end">
            <Button
              type="submit"
              disabled={createCommentMutation.isPending}
              isLoading={createCommentMutation.isPending}
            >
              댓글 작성
            </Button>
          </div>
        </form>
      ) : (
        <div className="bg-gray-50 rounded-lg p-4 text-center text-sm text-gray-600">
          댓글을 작성하려면 로그인이 필요합니다.
        </div>
      )}

      {/* Comments List */}
      {isLoading ? (
        <div className="text-center py-8 text-gray-500">댓글을 불러오는 중...</div>
      ) : comments.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          첫 댓글을 작성해보세요!
        </div>
      ) : (
        <div className="space-y-3">
          {comments.map((comment) => renderComment(comment))}
        </div>
      )}

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
          >
            이전
          </Button>
          <span className="px-4 py-2 text-sm text-gray-600">
            {page} / {pagination.totalPages}
          </span>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setPage(page + 1)}
            disabled={page === pagination.totalPages}
          >
            다음
          </Button>
        </div>
      )}
    </div>
  )
}
