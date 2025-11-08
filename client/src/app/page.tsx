import Link from 'next/link'
import { Card, CardHeader, CardTitle, CardContent, Badge } from '@/components/ui'
import MainLayout from '@/components/layout/MainLayout'

export default function HomePage() {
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} hover>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle>카테고리 {i}</CardTitle>
                    <Badge variant="primary">{i * 10} 게시물</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">
                    카테고리 설명이 여기에 표시됩니다. 이 카테고리에 대한 간단한 소개를 작성할 수 있습니다.
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Latest Posts */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">최신 게시물</h2>
            <Link href="/posts" className="text-primary-600 hover:text-primary-700 font-medium">
              전체보기 →
            </Link>
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <Card key={i}>
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        게시물 제목 {i}
                      </h3>
                      <Badge variant="default">카테고리</Badge>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">
                      게시물 내용의 미리보기가 여기에 표시됩니다...
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>작성자</span>
                      <span>•</span>
                      <span>조회수 {i * 100}</span>
                      <span>•</span>
                      <span>좋아요 {i * 10}</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <Badge variant="rank" rank={i}>
                      점수 {100 - i * 5}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Top Ranking */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">🏆 TOP 랭킹</h2>
            <Link href="/ranking" className="text-primary-600 hover:text-primary-700 font-medium">
              전체 랭킹 →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} hover>
                <div className="flex items-start gap-4">
                  <Badge variant="rank" rank={i} className="text-lg px-3 py-2">
                    {i}위
                  </Badge>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">
                      최고 점수 게시물 {i}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      카테고리 이름
                    </p>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span>⭐ {100 - i * 2}점</span>
                      <span>•</span>
                      <span>❤️ {200 - i * 10}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  )
}
