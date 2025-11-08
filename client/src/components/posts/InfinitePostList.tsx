'use client'

import { useInfiniteQuery } from '@tanstack/react-query'
import { useInView } from 'react-intersection-observer'
import { useEffect } from 'react'
import PostCard from '@/components/posts/PostCard'
import { Button, LoadingScreen } from '@/components/ui'

interface InfinitePostListProps {
  categoryId?: string
  showCategory?: boolean
}

export default function InfinitePostList({ 
  categoryId, 
  showCategory = false 
}: InfinitePostListProps) {
  const { ref, inView } = useInView({
    threshold: 0,
    rootMargin: '100px',
  })

  const fetchPosts = async ({ pageParam = 1 }) => {
    const params = new URLSearchParams({
      page: pageParam.toString(),
      limit: '10',
      ...(categoryId && { category: categoryId }),
    })

    const res = await fetch(`/api/posts?${params}`)
    if (!res.ok) throw new Error('게시글 조회 실패')
    return res.json()
  }

  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    queryKey: ['posts', 'infinite', categoryId],
    queryFn: fetchPosts,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { currentPage, totalPages } = lastPage.pagination
      return currentPage < totalPages ? currentPage + 1 : undefined
    },
  })

  // Auto-fetch when in view
  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage()
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage])

  if (status === 'pending') {
    return <LoadingScreen />
  }

  if (status === 'error') {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">게시글을 불러오는데 실패했습니다.</p>
        <p className="text-sm text-gray-500 mt-2">{(error as Error).message}</p>
      </div>
    )
  }

  const posts = data?.pages.flatMap((page) => page.posts) || []

  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">게시글이 없습니다.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post: any) => (
          <PostCard 
            key={post._id} 
            post={post} 
            showCategory={showCategory}
          />
        ))}
      </div>

      {/* Infinite scroll trigger */}
      <div ref={ref} className="flex justify-center py-8">
        {isFetchingNextPage ? (
          <div className="flex items-center gap-2 text-gray-500">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-600"></div>
            <span>로딩 중...</span>
          </div>
        ) : hasNextPage ? (
          <Button 
            onClick={() => fetchNextPage()} 
            variant="secondary"
            className="px-8"
          >
            더 보기
          </Button>
        ) : (
          <p className="text-gray-500 text-sm">모든 게시글을 불러왔습니다.</p>
        )}
      </div>
    </div>
  )
}
