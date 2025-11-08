'use client'

import { use, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import MainLayout from '@/components/layout/MainLayout'
import Comments from '@/components/comments/Comments'
import LazyImage from '@/components/common/LazyImage'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, LoadingScreen } from '@/components/ui'
import { usePost, useDeletePost, useToggleLike, useLikeStatus, useToggleBookmark, useBookmarkStatus } from '@/lib/api'
import { showError, showSuccess, showPromise } from '@/lib/toast'

interface PageProps {
  params: Promise<{ id: string }>
}

export default function PostDetailPage({ params }: PageProps) {
  const { id } = use(params)
  const router = useRouter()
  const { data: session } = useSession()
  const { data: postData, isLoading, error } = usePost(id)
  const deletePostMutation = useDeletePost()
  const { data: likeStatus } = useLikeStatus(id)
  const { data: bookmarkStatus } = useBookmarkStatus(id)
  const toggleLikeMutation = useToggleLike(id)
  const toggleBookmarkMutation = useToggleBookmark(id)

  const [likesCount, setLikesCount] = useState(0)

  const post = postData?.post

  // Update likes count when post loads
  useState(() => {
    if (post) {
      setLikesCount(post.stats?.likes || 0)
    }
  })

  const handleLike = async () => {
    if (!session) {
      showError('로그인이 필요합니다.')
      return
    }

    try {
      const result = await toggleLikeMutation.mutateAsync()
      setLikesCount(result.likesCount)
      showSuccess(result.message)
    } catch (error: any) {
      showError(error.message || '좋아요 처리 중 오류가 발생했습니다.')
    }
  }

  const handleBookmark = async () => {
    if (!session) {
      showError('로그인이 필요합니다.')
      return
    }

    try {
      const result = await toggleBookmarkMutation.mutateAsync()
      showSuccess(result.message)
    } catch (error: any) {
      showError(error.message || '북마크 처리 중 오류가 발생했습니다.')
    }
  }

  const handleDelete = async () => {
    if (!confirm('정말로 이 게시물을 삭제하시겠습니까?')) {
      return
    }

    try {
      await showPromise(
        deletePostMutation.mutateAsync(id),
        {
          loading: '게시물 삭제 중...',
          success: '게시물이 삭제되었습니다.',
          error: '게시물 삭제에 실패했습니다.',
        }
      )
      router.push('/categories')
    } catch (err) {
      // Error already handled by toast
    }
  }

  if (isLoading) {
    return (
      <MainLayout>
        <LoadingScreen message="게시물을 불러오는 중..." />
      </MainLayout>
    )
  }

  if (error || !post) {
    return (
      <MainLayout>
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">게시물을 찾을 수 없습니다.</p>
          <Link href="/categories">
            <Button>목록으로 돌아가기</Button>
          </Link>
        </div>
      </MainLayout>
    )
  }

  const isAuthor = session?.user?.id === post.authorId
  const category = typeof post.category === 'object' ? post.category : null
  const author = typeof post.author === 'object' ? post.author : null
  const totalScore = post.calculatedScore.totalScore
  const rank = post.calculatedScore.rank

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              {category && (
                <Link href={`/categories/${category._id}`}>
                  <Badge variant="primary" className="cursor-pointer hover:bg-primary-700">
                    {category.name}
                  </Badge>
                </Link>
              )}
              <Badge variant="rank" rank={rank}>
                {rank}위
              </Badge>
              <Badge variant={post.status === 'published' ? 'success' : 'default'}>
                {post.status === 'published' ? '게시됨' : post.status}
              </Badge>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{post.title}</h1>
            
            {/* Author & Meta */}
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span className="font-medium">
                {author ? author.profile.displayName : '익명'}
              </span>
              <span>•</span>
              <span>{new Date(post.createdAt).toLocaleDateString('ko-KR')}</span>
              <span>•</span>
              <span>조회 {post.stats.views}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            {/* Like & Bookmark Buttons */}
            <Button
              variant="secondary"
              size="sm"
              onClick={handleLike}
              disabled={toggleLikeMutation.isPending}
              className={likeStatus?.isLiked ? 'text-red-500' : ''}
            >
              {likeStatus?.isLiked ? '❤️' : '🤍'} {likesCount}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleBookmark}
              disabled={toggleBookmarkMutation.isPending}
              className={bookmarkStatus?.isBookmarked ? 'text-yellow-500' : ''}
            >
              {bookmarkStatus?.isBookmarked ? '⭐' : '☆'}
            </Button>

            {/* Edit & Delete Buttons (Author Only) */}
            {isAuthor && (
              <>
                <Link href={`/posts/${id}/edit`}>
                  <Button variant="secondary" size="sm">수정</Button>
                </Link>
                <Button 
                  variant="secondary" 
                  size="sm"
                  onClick={handleDelete}
                  disabled={deletePostMutation.isPending}
                >
                  삭제
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Score Card */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>평가 점수</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              {Object.entries(post.scores).map(([criterion, score]) => (
                <div key={criterion} className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-primary-600">{score}</div>
                  <div className="text-sm text-gray-600 mt-1">{criterion}</div>
                </div>
              ))}
            </div>
            <div className="text-center pt-4 border-t border-gray-200">
              <div className="text-4xl font-bold text-primary-600">{totalScore}</div>
              <div className="text-sm text-gray-600 mt-1">총점</div>
            </div>
          </CardContent>
        </Card>

        {/* Content */}
        <Card className="mb-6">
          <CardContent className="py-8">
            <div className="prose max-w-none">
              <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                {post.content}
              </div>
            </div>

            {/* Images */}
            {post.images && post.images.length > 0 && (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                {post.images.map((image, index) => (
                  <div key={index} className="rounded-lg overflow-hidden relative h-64 md:h-96">
                    <LazyImage
                      src={image.url} 
                      alt={image.alt || `이미지 ${index + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      objectFit="contain"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2">
                {post.tags.map((tag, index) => (
                  <Badge key={index} variant="default">
                    #{tag}
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Stats & Actions */}
        <Card className="mb-6">
          <CardContent className="py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <button className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors">
                  <span className="text-xl">❤️</span>
                  <span className="font-medium">{post.stats.likes}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-yellow-500 transition-colors">
                  <span className="text-xl">⭐</span>
                  <span className="font-medium">{post.stats.bookmarkCount}</span>
                </button>
                <div className="flex items-center gap-2 text-gray-600">
                  <span className="text-xl">💬</span>
                  <span className="font-medium">{post.stats.commentCount}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm">공유</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Comments Section */}
        <Card className="mb-8">
          <CardContent className="py-6">
            <Comments postId={id} />
          </CardContent>
        </Card>

        {/* Back Button */}
        <div className="mt-8 text-center">
          <Link href="/categories">
            <Button variant="secondary">목록으로 돌아가기</Button>
          </Link>
        </div>
      </div>
    </MainLayout>
  )
}
