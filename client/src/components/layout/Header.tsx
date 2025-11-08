'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { useSession } from 'next-auth/react'
import Button from '@/components/ui/Button'
import NotificationBell from '@/components/notifications/NotificationBell'

export default function Header() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const isActive = (path: string) => pathname === path

  return (
    <header dev-tools-id="Header" className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-primary-600">
              Ranking Category
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                isActive('/') ? 'text-primary-600' : 'text-gray-700'
              }`}
            >
              홈
            </Link>
            <Link
              href="/categories"
              className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                isActive('/categories') ? 'text-primary-600' : 'text-gray-700'
              }`}
            >
              카테고리
            </Link>
            <Link
              href="/posts"
              className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                isActive('/posts') ? 'text-primary-600' : 'text-gray-700'
              }`}
            >
              게시물
            </Link>
            <Link
              href="/ranking"
              className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                isActive('/ranking') ? 'text-primary-600' : 'text-gray-700'
              }`}
            >
              랭킹
            </Link>
            <Link
              href="/search"
              className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                isActive('/search') ? 'text-primary-600' : 'text-gray-700'
              }`}
            >
              검색
            </Link>
            <Link
              href="/my-posts"
              className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                isActive('/my-posts') ? 'text-primary-600' : 'text-gray-700'
              }`}
            >
              내 게시물
            </Link>
            {session?.user?.role === 'admin' && (
              <Link
                href="/admin"
                className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                  isActive('/admin') ? 'text-primary-600' : 'text-gray-700'
                }`}
              >
                관리자
              </Link>
            )}
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {session ? (
              <>
                <NotificationBell />
                <Link href="/profile/edit">
                  <Button variant="ghost" size="sm">
                    {session.user?.profile?.displayName || session.user?.username}
                  </Button>
                </Link>
                <Link href="/api/auth/signout">
                  <Button variant="secondary" size="sm">
                    로그아웃
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link href="/auth/signin">
                  <Button variant="ghost" size="sm">
                    로그인
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button variant="primary" size="sm">
                    회원가입
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button & Notification */}
          <div className="md:hidden flex items-center gap-2">
            {session && <NotificationBell />}
            <button
              className="p-2 rounded-lg hover:bg-gray-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6 text-gray-700"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
            
            {/* Menu Panel */}
            <div className="fixed top-16 right-0 bottom-0 w-64 bg-white shadow-xl z-50 md:hidden overflow-y-auto">
              <nav className="flex flex-col p-4">
                <Link
                  href="/"
                  className={`py-3 px-4 rounded-lg text-sm font-medium transition-colors ${
                    isActive('/') ? 'bg-primary-50 text-primary-600' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  홈
                </Link>
                <Link
                  href="/categories"
                  className={`py-3 px-4 rounded-lg text-sm font-medium transition-colors ${
                    isActive('/categories') ? 'bg-primary-50 text-primary-600' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  카테고리
                </Link>
                <Link
                  href="/posts"
                  className={`py-3 px-4 rounded-lg text-sm font-medium transition-colors ${
                    isActive('/posts') ? 'bg-primary-50 text-primary-600' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  게시물
                </Link>
                <Link
                  href="/ranking"
                  className={`py-3 px-4 rounded-lg text-sm font-medium transition-colors ${
                    isActive('/ranking') ? 'bg-primary-50 text-primary-600' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  랭킹
                </Link>
                <Link
                  href="/search"
                  className={`py-3 px-4 rounded-lg text-sm font-medium transition-colors ${
                    isActive('/search') ? 'bg-primary-50 text-primary-600' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  검색
                </Link>
                <Link
                  href="/my-posts"
                  className={`py-3 px-4 rounded-lg text-sm font-medium transition-colors ${
                    isActive('/my-posts') ? 'bg-primary-50 text-primary-600' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  내 게시물
                </Link>
                {session?.user?.role === 'admin' && (
                  <Link
                    href="/admin"
                    className={`py-3 px-4 rounded-lg text-sm font-medium transition-colors ${
                      isActive('/admin') ? 'bg-primary-50 text-primary-600' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    관리자
                  </Link>
                )}
                
                <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
                  {session ? (
                    <>
                      <div className="px-4 py-2 text-sm text-gray-600">
                        {session.user?.profile?.displayName || session.user?.username}
                      </div>
                      <Link href="/profile/edit" onClick={() => setIsMenuOpen(false)}>
                        <Button variant="ghost" size="sm" className="w-full justify-start">
                          프로필 편집
                        </Button>
                      </Link>
                      <Link href="/api/auth/signout" onClick={() => setIsMenuOpen(false)}>
                        <Button variant="secondary" size="sm" className="w-full">
                          로그아웃
                        </Button>
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link href="/auth/signin" onClick={() => setIsMenuOpen(false)}>
                        <Button variant="ghost" size="sm" className="w-full">
                          로그인
                        </Button>
                      </Link>
                      <Link href="/auth/signup" onClick={() => setIsMenuOpen(false)}>
                        <Button variant="primary" size="sm" className="w-full">
                          회원가입
                        </Button>
                      </Link>
                    </>
                  )}
                </div>
              </nav>
            </div>
          </>
        )}
      </div>
    </header>
  )
}
