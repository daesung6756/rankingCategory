import type { Metadata } from 'next'
import './globals.css'
import DevTools from '@/components/dev/DevTools'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: 'Rangking Admin',
  description: '랭킹 카테고리 관리자 페이지',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="antialiased">
        {children}
        <Toaster position="top-right" />
        <DevTools />
      </body>
    </html>
  )
}
