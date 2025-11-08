'use client'

import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { Card, CardHeader, CardTitle, CardContent, Badge } from '@/components/ui'
import { useToggleLike, useLikeStatus, useToggleBookmark, useBookmarkStatus } from '@/lib/api'
import { showError, showSuccess } from '@/lib/toast'
import { useState } from 'react'
import LazyImage from '@/components/common/LazyImage'

interface PostCardProps {
  post: any
  showCategory?: boolean
}

export default function PostCard({ post, showCategory = false }: PostCardProps) {
  const { data: session } = useSession()
  const { data: likeStatus } = useLikeStatus(post._id)
  const { data: bookmarkStatus } = useBookmarkStatus(post._id)
  const toggleLikeMutation = useToggleLike(post._id)
  const toggleBookmarkMutation = useToggleBookmark(post._id)
  
  const [likesCount, setLikesCount] = useState(post.stats?.likes || post.likesCount || 0)
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)

  // Update state when data loads
  useState(() => {
    if (likeStatus) {
      setIsLiked(likeStatus.isLiked)
    }
  })

  useState(() => {
    if (bookmarkStatus) {
      setIsBookmarked(bookmarkStatus.isBookmarked)
    }
  })

  const handleLike = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (!session) {
      showError('로그인이 필요합니다.')
      return
    }

    try {
      const result = await toggleLikeMutation.mutateAsync()
      setIsLiked(result.isLiked)
      setLikesCount(result.likesCount)
      showSuccess(result.message)
    } catch (error: any) {
      showError(error.message || '좋아요 처리 중 오류가 발생했습니다.')
    }
  }

  const handleBookmark = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (!session) {
      showError('로그인이 필요합니다.')
      return
    }

    try {
      const result = await toggleBookmarkMutation.mutateAsync()
      setIsBookmarked(result.isBookmarked)
      showSuccess(result.message)
    } catch (error: any) {
      showError(error.message || '북마크 처리 중 오류가 발생했습니다.')
    }
  }

  const category = typeof post.category === 'object' ? post.category : null
  const author = typeof post.author === 'object' ? post.author : null

  return (
    <Link href={`/posts/${post._id}`}>
      <Card hover className="h-full" dev-tools-id="PostCard">
        <CardHeader>
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <Badge variant="rank" rank={post.calculatedScore?.rank || 0}>
                {post.calculatedScore?.rank || 0}위
              </Badge>
              {showCategory && category && (
                <Badge variant="primary" className="text-xs">
                  {category.name}
                </Badge>
              )}
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary-600">
                {post.calculatedScore?.totalScore || 0}
              </div>
              <div className="text-xs text-gray-500">점</div>
            </div>
          </div>
          <CardTitle className="line-clamp-2">{post.title}</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Thumbnail Image */}
          {post.images && post.images.length > 0 && (
            <div className="mb-4 rounded-lg overflow-hidden h-40 relative">
              <LazyImage
                src={post.images[0].url} 
                alt={post.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                objectFit="cover"
              />
            </div>
          )}
          
          <p className="text-sm text-gray-600 line-clamp-3 mb-4">
            {post.content}
          </p>
          
          {/* Stats and Actions */}
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-500">
              {author?.profile?.displayName || '익명'}
            </span>
            <div className="flex items-center gap-3">
              {/* Like Button */}
              <button
                onClick={handleLike}
                disabled={toggleLikeMutation.isPending}
                className={`flex items-center gap-1 transition-colors ${
                  isLiked || likeStatus?.isLiked
                    ? 'text-red-500 hover:text-red-600'
                    : 'text-gray-500 hover:text-red-500'
                }`}
                title={isLiked || likeStatus?.isLiked ? '좋아요 취소' : '좋아요'}
              >
                <span>{isLiked || likeStatus?.isLiked ? '❤️' : '🤍'}</span>
                <span>{likesCount}</span>
              </button>

              {/* Bookmark Button */}
              <button
                onClick={handleBookmark}
                disabled={toggleBookmarkMutation.isPending}
                className={`transition-colors ${
                  isBookmarked || bookmarkStatus?.isBookmarked
                    ? 'text-yellow-500 hover:text-yellow-600'
                    : 'text-gray-500 hover:text-yellow-500'
                }`}
                title={isBookmarked || bookmarkStatus?.isBookmarked ? '북마크 해제' : '북마크'}
              >
                {isBookmarked || bookmarkStatus?.isBookmarked ? '⭐' : '☆'}
              </button>

              {/* Views */}
              <span className="text-gray-500">
                👁️ {post.stats?.views || post.viewsCount || 0}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
