'use client'

import Link from 'next/link'
import { Card, CardHeader, CardTitle, CardContent, Badge } from '@/components/ui'
import MainLayout from '@/components/layout/MainLayout'
import { useCategories, usePosts, useRanking } from '@/lib/api'

export default function HomePage() {
  const { data: categoriesData, isLoading: categoriesLoading } = useCategories({ 
    limit: 6,
    isActive: true 
  })
  const { data: postsData, isLoading: postsLoading } = usePosts({ 
    limit: 5,
    status: 'published',
    sortBy: 'createdAt',
    order: 'desc'
  })
  const { data: rankingData, isLoading: rankingLoading } = useRanking({ 
    page: 1,
    limit: 3 
  })

  const categories = categoriesData?.categories || []
  const posts = postsData?.posts || []
  const topPosts = rankingData?.posts || []

  return (
    <MainLayout>
      <div className="space-y-12">
        {/* Hero Section */}
        <section className="text-center py-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            커뮤니티 랭킹 플랫폼
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            카테고리별로 게시물을 등록하고 평가하여 최고의 콘텐츠를 찾아보세요
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/categories">
              <button className="bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors">
                카테고리 둘러보기
              </button>
            </Link>
            <Link href="/posts/new">
              <button className="bg-white border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                게시물 작성하기
              </button>
            </Link>
          </div>
        </section>

        {/* Popular Categories */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">인기 카테고리</h2>
            <Link href="/categories" className="text-primary-600 hover:text-primary-700 font-medium">
              전체보기 →
            </Link>
          </div>
          {categoriesLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
            </div>
          ) : categories.length === 0 ? (
            <p className="text-center text-gray-500 py-8">등록된 카테고리가 없습니다.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((category) => (
                <Link key={category._id} href={`/categories/${category._id}`}>
                  <Card hover>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{category.metadata?.icon || '📁'}</span>
                          <CardTitle>{category.name}</CardTitle>
                        </div>
                        <Badge variant="primary">{category.postCount} 게시물</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 text-sm">
                        {category.description || '카테고리 설명이 없습니다.'}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Latest Posts */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">최신 게시물</h2>
            <Link href="/posts" className="text-primary-600 hover:text-primary-700 font-medium">
              전체보기 →
            </Link>
          </div>
          {postsLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
            </div>
          ) : posts.length === 0 ? (
            <p className="text-center text-gray-500 py-8">등록된 게시물이 없습니다.</p>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <Link key={post._id} href={`/posts/${post._id}`}>
                  <Card hover>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {post.title}
                          </h3>
                          <Badge variant="default">카테고리</Badge>
                        </div>
                        <p className="text-gray-600 text-sm mb-2">
                          {post.content?.substring(0, 100)}
                          {post.content && post.content.length > 100 ? '...' : ''}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>작성자</span>
                          <span>•</span>
                          <span>조회수 {post.stats.views}</span>
                          <span>•</span>
                          <span>좋아요 {post.stats.likes}</span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <Badge variant="rank" rank={1}>
                          점수 {post.calculatedScore?.totalScore || 0}
                        </Badge>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Top Ranking */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">🏆 TOP 랭킹</h2>
            <Link href="/ranking" className="text-primary-600 hover:text-primary-700 font-medium">
              전체 랭킹 →
            </Link>
          </div>
          {rankingLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
            </div>
          ) : topPosts.length === 0 ? (
            <p className="text-center text-gray-500 py-8">랭킹 데이터가 없습니다.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topPosts.map((post) => (
                <Link key={post._id} href={`/posts/${post._id}`}>
                  <Card hover>
                    <div className="flex items-start gap-4">
                      <Badge variant="rank" rank={post.rank} className="text-lg px-3 py-2">
                        {post.rank}위
                      </Badge>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {post.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          카테고리
                        </p>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <span>⭐ {post.calculatedScore?.totalScore || 0}점</span>
                          <span>•</span>
                          <span>❤️ {post.stats.likes}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </MainLayout>
  )
}
