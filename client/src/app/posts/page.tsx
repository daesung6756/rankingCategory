'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import MainLayout from '@/components/layout/MainLayout'
import PostCard from '@/components/posts/PostCard'
import { Button, LoadingScreen } from '@/components/ui'
import { usePosts, useCategories } from '@/lib/api'

export default function PostsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get('category')
  
  const [sortBy, setSortBy] = useState<'createdAt' | 'totalScore'>('createdAt')
  const [page, setPage] = useState(1)
  const limit = 12

  const { data: categoriesData } = useCategories({ limit: 100 })
  const { data: postsData, isLoading } = usePosts({
    category: categoryParam || undefined,
    status: 'published',
    sortBy,
    order: 'desc',
    page,
    limit,
  })

  const posts = postsData?.posts || []
  const pagination = postsData?.pagination
  const categories = categoriesData?.categories || []
  const selectedCategory = categories.find(c => c._id === categoryParam)

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {selectedCategory ? `${selectedCategory.name} 게시글` : '모든 게시글'}
          </h1>
          <p className="text-gray-600">
            {selectedCategory?.description || '전체 게시글을 확인하세요'}
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={!categoryParam ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => router.push('/posts')}
            >
              전체
            </Button>
            {categories.filter(c => c.isActive).map((category) => (
              <Button
                key={category._id}
                variant={categoryParam === category._id ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => router.push(`/posts?category=${category._id}`)}
              >
                {category.name}
              </Button>
            ))}
          </div>

          {/* Sort Options */}
          <div className="flex gap-2">
            <Button
              variant={sortBy === 'createdAt' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setSortBy('createdAt')}
            >
              최신순
            </Button>
            <Button
              variant={sortBy === 'totalScore' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setSortBy('totalScore')}
            >
              점수순
            </Button>
          </div>
        </div>

        {/* Posts Grid */}
        {isLoading ? (
          <LoadingScreen />
        ) : posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">게시글이 없습니다.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {posts.map((post: any) => (
                <PostCard key={post._id} post={post} showCategory={!categoryParam} />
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
                  {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
                    .filter(p => {
                      // Show first, last, current, and adjacent pages
                      return (
                        p === 1 ||
                        p === pagination.totalPages ||
                        Math.abs(p - page) <= 1
                      )
                    })
                    .map((p, i, arr) => {
                      // Add ellipsis
                      if (i > 0 && arr[i - 1] !== p - 1) {
                        return [
                          <span key={`ellipsis-${p}`} className="px-2">
                            ...
                          </span>,
                          <Button
                            key={p}
                            variant={page === p ? 'primary' : 'secondary'}
                            size="sm"
                            onClick={() => setPage(p)}
                          >
                            {p}
                          </Button>,
                        ]
                      }
                      return (
                        <Button
                          key={p}
                          variant={page === p ? 'primary' : 'secondary'}
                          size="sm"
                          onClick={() => setPage(p)}
                        >
                          {p}
                        </Button>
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
