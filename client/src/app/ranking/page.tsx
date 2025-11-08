'use client'

import { useState } from 'react'
import Link from 'next/link'
import MainLayout from '@/components/layout/MainLayout'
import { Card, CardHeader, CardTitle, CardContent, Badge } from '@/components/ui'
import { useRanking, useCategories } from '@/lib/api'

export default function RankingPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [page, setPage] = useState(1)
  const limit = 50

  const { data: categoriesData } = useCategories({ isActive: true })
  const { data: rankingData, isLoading } = useRanking({
    page,
    limit,
    category: selectedCategory || undefined,
  })

  const categories = categoriesData?.categories || []
  const posts = rankingData?.posts || []
  const pagination = rankingData?.pagination

  const getRankBadgeStyle = (rank: number) => {
    if (rank === 1) return 'bg-yellow-500 text-white'
    if (rank === 2) return 'bg-gray-400 text-white'
    if (rank === 3) return 'bg-amber-600 text-white'
    return 'bg-gray-200 text-gray-700'
  }

  const getRankEmoji = (rank: number) => {
    if (rank === 1) return '🥇'
    if (rank === 2) return '🥈'
    if (rank === 3) return '🥉'
    return null
  }

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            🏆 랭킹
          </h1>
          <p className="text-lg text-gray-600">
            최고 점수를 받은 게시물들을 확인하세요
          </p>
        </div>

        {/* Category Filter */}
        <Card className="mb-6">
          <CardContent className="py-4">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-sm font-medium text-gray-700">카테고리:</span>
              <button
                onClick={() => {
                  setSelectedCategory('')
                  setPage(1)
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === ''
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                전체
              </button>
              {categories.map((category) => (
                <button
                  key={category._id}
                  onClick={() => {
                    setSelectedCategory(category._id)
                    setPage(1)
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category._id
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.metadata?.icon} {category.name}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Ranking List */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        ) : posts.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-500">랭킹 데이터가 없습니다.</p>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Top 3 Spotlight */}
            {page === 1 && posts.length >= 3 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {posts.slice(0, 3).map((post) => (
                  <Link key={post._id} href={`/posts/${post._id}`}>
                    <Card hover className="relative overflow-hidden">
                      <div className={`absolute top-0 right-0 w-20 h-20 ${getRankBadgeStyle(post.rank)}`} 
                           style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }}>
                        <span className="absolute top-2 right-2 text-2xl">
                          {getRankEmoji(post.rank)}
                        </span>
                      </div>
                      <CardHeader>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="rank" rank={post.rank} className="text-lg px-3 py-1">
                            {post.rank}위
                          </Badge>
                          {post.category && (
                            <Badge variant="primary">
                              {post.category.name}
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-center mb-4">
                          <div className="text-4xl font-bold text-primary-600">
                            {post.calculatedScore?.totalScore || 0}
                          </div>
                          <div className="text-sm text-gray-600">총점</div>
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                          {post.content}
                        </p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>{post.author.profile.displayName}</span>
                          <div className="flex items-center gap-2">
                            <span>❤️ {post.stats.likes}</span>
                            <span>👁️ {post.stats.views}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}

            {/* Full Ranking List */}
            <Card>
              <CardHeader>
                <CardTitle>전체 랭킹</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {posts.map((post) => (
                    <Link key={post._id} href={`/posts/${post._id}`}>
                      <div className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-lg transition-colors">
                        {/* Rank */}
                        <div className={`flex items-center justify-center w-12 h-12 rounded-lg font-bold text-lg ${getRankBadgeStyle(post.rank)}`}>
                          {getRankEmoji(post.rank) || post.rank}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            {post.category && (
                              <Badge variant="default">
                                {post.category.name}
                              </Badge>
                            )}
                            <h3 className="font-semibold text-gray-900 truncate">
                              {post.title}
                            </h3>
                          </div>
                          <p className="text-sm text-gray-600 line-clamp-1">
                            {post.content}
                          </p>
                          <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                            <span>{post.author.profile.displayName}</span>
                            <span>•</span>
                            <span>❤️ {post.stats.likes}</span>
                            <span>•</span>
                            <span>👁️ {post.stats.views}</span>
                          </div>
                        </div>

                        {/* Score */}
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary-600">
                            {post.calculatedScore?.totalScore || 0}
                          </div>
                          <div className="text-xs text-gray-500">점</div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Pagination */}
            {pagination && pagination.totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <button
                  onClick={() => setPage(page - 1)}
                  disabled={page === 1}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200"
                >
                  이전
                </button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(pagination.totalPages, 10) }, (_, i) => {
                    const pageNum = i + 1 + Math.floor((page - 1) / 10) * 10
                    if (pageNum > pagination.totalPages) return null
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setPage(pageNum)}
                        className={`px-3 py-2 rounded-lg ${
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
                <button
                  onClick={() => setPage(page + 1)}
                  disabled={page === pagination.totalPages}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200"
                >
                  다음
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </MainLayout>
  )
}
