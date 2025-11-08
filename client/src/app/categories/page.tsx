'use client'

import Link from 'next/link'
import MainLayout from '@/components/layout/MainLayout'
import { Card, CardHeader, CardTitle, CardContent, CardFooter, Badge, Button } from '@/components/ui'
import { useCategories } from '@/lib/api'

export default function CategoriesPage() {
  const { data, isLoading, error } = useCategories({ isActive: true })

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <p className="text-gray-600">로딩 중...</p>
          </div>
        </div>
      </MainLayout>
    )
  }

  if (error) {
    return (
      <MainLayout>
        <div className="text-center py-12">
          <p className="text-red-600 mb-4">카테고리를 불러오는데 실패했습니다.</p>
          <Button onClick={() => window.location.reload()}>다시 시도</Button>
        </div>
      </MainLayout>
    )
  }

  const categories = data?.categories || []
  const totalPosts = categories.reduce((sum, c) => sum + c.postCount, 0)
  const maxPosts = categories.length > 0 ? Math.max(...categories.map(c => c.postCount)) : 0

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">카테고리</h1>
            <p className="text-gray-600">
              관심있는 카테고리를 선택하고 게시물을 둘러보세요
            </p>
          </div>
          <Button variant="primary">
            <Link href="/categories/new">
              카테고리 생성
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary-600">{categories.length}</p>
                <p className="text-sm text-gray-600 mt-1">전체 카테고리</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">{totalPosts}</p>
                <p className="text-sm text-gray-600 mt-1">전체 게시물</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-orange-600">{maxPosts}</p>
                <p className="text-sm text-gray-600 mt-1">최다 게시물</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Categories Grid */}
        {categories.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-600 mb-4">아직 카테고리가 없습니다.</p>
              <Button variant="primary">
                <Link href="/categories/new">
                  첫 번째 카테고리 만들기
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link key={category._id} href={`/categories/${category.slug}`}>
                <Card hover className="h-full">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-4xl">{category.metadata?.icon || '📁'}</span>
                      <Badge variant="primary">{category.postCount} 게시물</Badge>
                    </div>
                    <CardTitle>{category.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm mb-4">
                      {category.description || '카테고리 설명이 없습니다.'}
                    </p>
                    {category.scoringCriteria && category.scoringCriteria.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-gray-700">평가 기준:</p>
                        <div className="flex flex-wrap gap-2">
                          {category.scoringCriteria.map((criteria) => (
                            <span
                              key={criteria.name}
                              className="text-xs bg-gray-100 px-2 py-1 rounded"
                            >
                              {criteria.name} ({criteria.weight}%)
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                  <CardFooter>
                    <Button variant="ghost" size="sm" className="w-full">
                      게시물 보기 →
                    </Button>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  )
}
