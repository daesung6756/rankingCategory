'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import MainLayout from '@/components/layout/MainLayout'
import PostCard from '@/components/posts/PostCard'
import { Card, CardContent, Button } from '@/components/ui'
import { useLikedPosts, useBookmarkedPosts } from '@/lib/api'

export default function MyPostsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'likes' | 'bookmarks'>('likes')
  const [page, setPage] = useState(1)
  const limit = 12

  const { data: likesData, isLoading: likesLoading } = useLikedPosts(page, limit)
  const { data: bookmarksData, isLoading: bookmarksLoading } = useBookmarkedPosts(page, limit)

  // Redirect if not authenticated
  if (status === 'unauthenticated') {
    router.push('/auth/signin?message=로그인이 필요합니다.')
    return null
  }

  if (status === 'loading') {
    return (
      <MainLayout>
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </MainLayout>
    )
  }

  const isLoading = activeTab === 'likes' ? likesLoading : bookmarksLoading
  const likePosts = likesData?.likes.map((l: any) => l.post) || []
  const bookmarkPosts = bookmarksData?.bookmarks.map((b: any) => b.post) || []
  const posts = activeTab === 'likes' ? likePosts : bookmarkPosts
  const pagination = activeTab === 'likes' ? likesData?.pagination : bookmarksData?.pagination

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">내 게시물</h1>
          <p className="text-gray-600">
            좋아요하거나 북마크한 게시물을 확인하세요
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-200">
          <button
            onClick={() => {
              setActiveTab('likes')
              setPage(1)
            }}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'likes'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            좋아요 {likesData && `(${likesData.pagination.total})`}
          </button>
          <button
            onClick={() => {
              setActiveTab('bookmarks')
              setPage(1)
            }}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'bookmarks'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            북마크 {bookmarksData && `(${bookmarksData.pagination.total})`}
          </button>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        ) : posts.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-500 mb-4">
                {activeTab === 'likes' ? '좋아요한 게시물이 없습니다.' : '북마크한 게시물이 없습니다.'}
              </p>
              <Button onClick={() => router.push('/categories')}>
                게시물 둘러보기
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {posts.map((post: any) => (
                <PostCard key={post._id} post={post} showCategory />
              ))}
            </div>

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
                <div className="flex items-center gap-2">
                  {Array.from({ length: Math.min(pagination.totalPages, 5) }, (_, i) => {
                    const pageNum = i + 1
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setPage(pageNum)}
                        className={`px-3 py-1 rounded ${
                          page === pageNum
                            ? 'bg-primary-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {pageNum}
                      </button>
                    )
                  })}
                </div>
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
          </>
        )}
      </div>
    </MainLayout>
  )
}
