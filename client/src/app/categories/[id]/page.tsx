'use client'

import { use, useState } from 'react'
import Link from 'next/link'
import MainLayout from '@/components/layout/MainLayout'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '@/components/ui'
import { useCategory, usePosts } from '@/lib/api'

interface PageProps {
  params: Promise<{ id: string }>
}

export default function CategoryDetailPage({ params }: PageProps) {
  const { id } = use(params)
  const [sortBy, setSortBy] = useState<'createdAt' | 'totalScore'>('totalScore')
  const [page, setPage] = useState(1)
  const limit = 12

  const { data: categoryData, isLoading: categoryLoading, error: categoryError } = useCategory(id)
  const { data: postsData, isLoading: postsLoading } = usePosts({
    category: id,
    status: 'published',
    sortBy,
    order: 'desc',
    page,
    limit,
  })

  const category = categoryData?.category
  const posts = postsData?.posts || []
  const pagination = postsData?.pagination

  if (categoryLoading) {
    return (
      <MainLayout>
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </MainLayout>
    )
  }

  if (categoryError || !category) {
    return (
      <MainLayout>
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">카테고리를 찾을 수 없습니다.</p>
          <Link href="/categories">
            <Button>목록으로 돌아가기</Button>
          </Link>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">
        {/* Category Header */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-8 mb-8 text-white">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-5xl">{category.metadata?.icon || '📁'}</span>
                <h1 className="text-4xl font-bold">{category.name}</h1>
              </div>
              <p className="text-primary-100 text-lg mb-4">
                {category.description || '카테고리 설명이 없습니다.'}
              </p>
              <div className="flex items-center gap-4 text-sm">
                <Badge variant="default" className="bg-white text-primary-600">
                  {category.postCount} 게시물
                </Badge>
                {category.isActive ? (
                  <Badge variant="success">활성</Badge>
                ) : (
                  <Badge variant="default">비활성</Badge>
                )}
              </div>
            </div>
            <Link href="/posts/new">
              <Button className="bg-white text-primary-600 hover:bg-primary-50">
                게시물 작성
              </Button>
            </Link>
          </div>
        </div>

        {/* Scoring Criteria */}
        {category.scoringCriteria && category.scoringCriteria.length > 0 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>평가 기준</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {category.scoringCriteria.map((criteria) => (
                  <div key={criteria.name} className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="font-semibold text-gray-900">{criteria.name}</div>
                    <div className="text-sm text-gray-600 mt-1">
                      최대 {criteria.maxScore}점
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Filter & Sort */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">정렬:</span>
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as 'createdAt' | 'totalScore')
                setPage(1)
              }}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="totalScore">높은 점수순</option>
              <option value="createdAt">최신순</option>
            </select>
          </div>
          <div className="text-sm text-gray-600">
            {pagination && `총 ${pagination.total}개의 게시물`}
          </div>
        </div>

        {/* Posts Grid */}
        {postsLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        ) : posts.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-500 mb-4">등록된 게시물이 없습니다.</p>
              <Link href="/posts/new">
                <Button>첫 게시물 작성하기</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {posts.map((post) => (
                <Link key={post._id} href={`/posts/${post._id}`}>
                  <Card hover className="h-full">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <Badge variant="rank" rank={post.calculatedScore.rank}>
                          {post.calculatedScore.rank}위
                        </Badge>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary-600">
                            {post.calculatedScore.totalScore}
                          </div>
                          <div className="text-xs text-gray-500">점</div>
                        </div>
                      </div>
                      <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                        {post.content}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{post.author.profile.displayName}</span>
                        <div className="flex items-center gap-3">
                          <span>❤️ {post.stats.likes}</span>
                          <span>👁️ {post.stats.views}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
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
                  {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((pageNum) => (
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
                  ))}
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
