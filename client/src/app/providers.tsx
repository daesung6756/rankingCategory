'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { SessionProvider } from 'next-auth/react'
import { useState } from 'react'
import { ErrorBoundary } from '@/components/error/ErrorBoundary'

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 5 * 60 * 1000, // 5분 - 데이터가 신선한 것으로 간주되는 시간
            gcTime: 10 * 60 * 1000, // 10분 - 캐시에 데이터를 보관하는 시간
            refetchOnWindowFocus: false, // 윈도우 포커스 시 자동 refetch 비활성화
            refetchOnMount: false, // 컴포넌트 마운트 시 자동 refetch 비활성화 (stale data가 아닐 경우)
            refetchOnReconnect: true, // 네트워크 재연결 시 refetch
            retry: 1, // 실패 시 1번만 재시도
          },
        },
      })
  )

  return (
    <ErrorBoundary>
      <SessionProvider>
        <QueryClientProvider client={queryClient}>
          {children}
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </SessionProvider>
    </ErrorBoundary>
  )
}
