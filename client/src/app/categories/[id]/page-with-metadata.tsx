import { generateSEO } from '@/lib/seo'
import CategoryDetailClient from './CategoryDetailClient'

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params
  
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories/${id}`, {
      cache: 'no-store',
    })
    
    if (!res.ok) {
      return generateSEO({
        title: '카테고리를 찾을 수 없습니다',
        description: '요청하신 카테고리를 찾을 수 없습니다.',
      })
    }
    
    const data = await res.json()
    const category = data.category
    
    return generateSEO({
      title: category.name,
      description: category.description || `${category.name} 카테고리의 랭킹 게시글을 확인하세요.`,
      keywords: [category.name, '랭킹', '카테고리', ...category.criteria.map((c: any) => c.name)],
      ogImage: category.icon,
    })
  } catch (error) {
    return generateSEO({
      title: '카테고리 로딩 중 오류 발생',
      description: '카테고리를 불러오는 중 오류가 발생했습니다.',
    })
  }
}

export default function CategoryDetailPage({ params }: PageProps) {
  return <CategoryDetailClient params={params} />
}
