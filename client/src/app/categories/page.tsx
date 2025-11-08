import Link from 'next/link'
import MainLayout from '@/components/layout/MainLayout'
import { Card, CardHeader, CardTitle, CardContent, CardFooter, Badge, Button } from '@/components/ui'

export default function CategoriesPage() {
  // TODO: 실제 API에서 카테고리 데이터 가져오기
  const categories = [
    {
      id: '1',
      name: '맛집',
      slug: 'restaurants',
      description: '전국의 맛집을 추천하고 평가하는 카테고리입니다.',
      postsCount: 45,
      icon: '🍔',
      scoringCriteria: [
        { name: '맛', weight: 40 },
        { name: '가격', weight: 30 },
        { name: '서비스', weight: 20 },
        { name: '분위기', weight: 10 },
      ],
    },
    {
      id: '2',
      name: '영화',
      slug: 'movies',
      description: '영화 리뷰와 추천을 공유하는 카테고리입니다.',
      postsCount: 78,
      icon: '🎬',
      scoringCriteria: [
        { name: '스토리', weight: 35 },
        { name: '연기', weight: 25 },
        { name: '영상미', weight: 20 },
        { name: '음악', weight: 20 },
      ],
    },
    {
      id: '3',
      name: '여행지',
      slug: 'travel',
      description: '국내외 여행지를 소개하고 추천하는 카테고리입니다.',
      postsCount: 62,
      icon: '✈️',
      scoringCriteria: [
        { name: '경치', weight: 30 },
        { name: '접근성', weight: 25 },
        { name: '가격', weight: 25 },
        { name: '즐길거리', weight: 20 },
      ],
    },
    {
      id: '4',
      name: '카페',
      slug: 'cafes',
      description: '분위기 좋은 카페를 소개하는 카테고리입니다.',
      postsCount: 91,
      icon: '☕',
      scoringCriteria: [
        { name: '커피맛', weight: 35 },
        { name: '분위기', weight: 30 },
        { name: '가격', weight: 20 },
        { name: '접근성', weight: 15 },
      ],
    },
    {
      id: '5',
      name: '도서',
      slug: 'books',
      description: '책을 추천하고 리뷰하는 카테고리입니다.',
      postsCount: 34,
      icon: '📚',
      scoringCriteria: [
        { name: '내용', weight: 40 },
        { name: '문체', weight: 25 },
        { name: '가독성', weight: 20 },
        { name: '가격', weight: 15 },
      ],
    },
    {
      id: '6',
      name: '앱/서비스',
      slug: 'apps',
      description: '유용한 앱과 웹 서비스를 공유하는 카테고리입니다.',
      postsCount: 56,
      icon: '📱',
      scoringCriteria: [
        { name: '기능성', weight: 35 },
        { name: 'UI/UX', weight: 30 },
        { name: '가격', weight: 20 },
        { name: '안정성', weight: 15 },
      ],
    },
  ]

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
                <p className="text-3xl font-bold text-green-600">
                  {categories.reduce((sum, c) => sum + c.postsCount, 0)}
                </p>
                <p className="text-sm text-gray-600 mt-1">전체 게시물</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-orange-600">
                  {Math.max(...categories.map(c => c.postsCount))}
                </p>
                <p className="text-sm text-gray-600 mt-1">최다 게시물</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link key={category.id} href={`/categories/${category.slug}`}>
              <Card hover className="h-full">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-4xl">{category.icon}</span>
                    <Badge variant="primary">{category.postsCount} 게시물</Badge>
                  </div>
                  <CardTitle>{category.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm mb-4">
                    {category.description}
                  </p>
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
      </div>
    </MainLayout>
  )
}
