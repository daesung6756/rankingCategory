'use client'

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import MainLayout from '@/components/layout/MainLayout'
import PostCard from '@/components/posts/PostCard'
import { Card, CardContent, Button, Input } from '@/components/ui'
import { useSearchPosts, useCategories } from '@/lib/api'

export default function SearchPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const initialQuery = searchParams?.get('q') || ''
  const initialCategory = searchParams?.get('category') || ''

  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [categoryFilter, setCategoryFilter] = useState(initialCategory)
  const [page, setPage] = useState(1)
  const [submittedQuery, setSubmittedQuery] = useState(initialQuery)
  const limit = 12

  const { data: categoriesData } = useCategories({ isActive: true })
  const { data: searchData, isLoading } = useSearchPosts({
    q: submittedQuery,
    category: categoryFilter || undefined,
    page,
    limit,
  })

  const categories = categoriesData?.categories || []
  const posts = searchData?.posts || []
  const pagination = searchData?.pagination

  // Update URL when search params change
  useEffect(() => {
    if (submittedQuery) {
      const params = new URLSearchParams()
      params.set('q', submittedQuery)
      if (categoryFilter) {
        params.set('category', categoryFilter)
      }
      router.push(`/search?${params.toString()}`, { scroll: false })
    }
  }, [submittedQuery, categoryFilter, router])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      setSubmittedQuery(searchQuery.trim())
      setPage(1)
    }
  }

  const handleCategoryChange = (category: string) => {
    setCategoryFilter(category)
    setPage(1)
  }

  const highlightText = (text: string, query: string) => {
    if (!query) return text

    const parts = text.split(new RegExp(`(${query})`, 'gi'))
    return parts.map((part, index) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={index} className="bg-yellow-200 px-1">
          {part}
        </mark>
      ) : (
        part
      )
    )
  }

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">검색</h1>
          <p className="text-gray-600">게시물을 검색하세요</p>
        </div>

        {/* Search Form */}
        <Card className="mb-6">
          <CardContent className="py-6">
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="flex gap-2">
                <Input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="제목, 내용, 태그로 검색..."
                  className="flex-1"
                />
                <Button type="submit" variant="primary">
                  검색
                </Button>
              </div>

              {/* Category Filter */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm text-gray-600">카테고리:</span>
                <button
                  type="button"
                  onClick={() => handleCategoryChange('')}
                  className={`px-3 py-1 text-sm rounded-full transition-colors ${
                    categoryFilter === ''
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  전체
                </button>
                {categories.map((category) => (
                  <button
                    key={category._id}
                    type="button"
                    onClick={() => handleCategoryChange(category._id)}
                    className={`px-3 py-1 text-sm rounded-full transition-colors ${
                      categoryFilter === category._id
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Results */}
        {!submittedQuery ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-500">검색어를 입력해주세요</p>
            </CardContent>
          </Card>
        ) : isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        ) : posts.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-500 mb-2">
                <strong>"{submittedQuery}"</strong>에 대한 검색 결과가 없습니다.
              </p>
              <p className="text-sm text-gray-400">다른 검색어로 시도해보세요.</p>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Results Summary */}
            <div className="mb-6 text-sm text-gray-600">
              <strong>"{submittedQuery}"</strong>에 대한 검색 결과{' '}
              {pagination && `${pagination.total}개`}
            </div>

            {/* Posts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {posts.map((post) => (
                <div key={post._id}>
                  <PostCard post={post} showCategory />
                </div>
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
