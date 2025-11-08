import { generateSEO } from '@/lib/seo'
import PostDetailClient from './PostDetailClient'

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params
  
  try {
    // Fetch post data for metadata
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts/${id}`, {
      cache: 'no-store',
    })
    
    if (!res.ok) {
      return generateSEO({
        title: '게시글을 찾을 수 없습니다',
      })
    }
    
    const data = await res.json()
    const post = data.post
    
    const category = typeof post.category === 'object' ? post.category : null
    const author = typeof post.author === 'object' ? post.author : null
    
    return generateSEO({
      title: post.title,
      description: post.content.substring(0, 160),
      keywords: post.tags || [],
      openGraph: {
        type: 'article',
        images: post.images?.[0]?.url ? [post.images[0].url] : undefined,
        article: {
          publishedTime: post.createdAt,
          modifiedTime: post.updatedAt,
          authors: [author?.profile?.displayName || '익명'],
          tags: post.tags || [],
        },
      },
    })
  } catch (error) {
    return generateSEO({
      title: '게시글 로딩 중 오류 발생',
    })
  }
}

export default function PostDetailPage({ params }: PageProps) {
  return <PostDetailClient params={params} />
}
