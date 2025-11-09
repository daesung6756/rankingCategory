'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import ProfileAvatar from './ProfileAvatar'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

interface UserSession {
  user: {
    email: string
    username: string
    displayName?: string
    role: string
  }
}

const menuItems = [
  {
    icon: '📊',
    label: '대시보드',
    href: '/',
  },
  {
    icon: '👥',
    label: '사용자 관리',
    href: '/users',
  },
  {
    icon: '📝',
    label: '게시글 관리',
    href: '/posts',
  },
  {
    icon: '💬',
    label: '댓글 관리',
    href: '/comments',
  },
  {
    icon: '🏷️',
    label: '카테고리 관리',
    href: '/categories',
  },
  {
    icon: '⚙️',
    label: '설정',
    href: '/settings',
  },
]

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname()
  const [session, setSession] = useState<UserSession | null>(null)

  useEffect(() => {
    // Fetch current user session
    fetch('/api/auth/session')
      .then(res => res.json())
      .then(data => {
        if (data.user) {
          setSession(data)
        }
      })
      .catch(err => console.error('Failed to fetch session:', err))
  }, [])

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        dev-tools-id="Sidebar"
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          flex flex-col w-64 bg-white border-r border-gray-200
          transform transition-transform duration-300 ease-in-out lg:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full" dev-tools-id="Sidebar.Container">
          {/* Logo */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200" dev-tools-id="Sidebar.Logo">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-400 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Rangking</span>
            </Link>
            <button
              onClick={onClose}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {menuItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`
                    flex items-center space-x-3 px-4 py-3 rounded-lg
                    transition-all duration-200
                    ${
                      isActive
                        ? 'bg-blue-50 text-blue-600 font-medium'
                        : 'text-gray-700 hover:bg-gray-50'
                    }
                  `}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-sm">{item.label}</span>
                </Link>
              )
            })}
          </nav>

          {/* User Info */}
          <div className="px-4 py-4 border-t border-gray-200">
            <div className="mb-2">
              {session ? (
                <ProfileAvatar 
                  name={session.user.displayName || session.user.username || '사용자'}
                  email={session.user.email || ''}
                />
              ) : (
                <ProfileAvatar 
                  name="로딩 중..."
                  email=""
                  initial="?"
                />
              )}
            </div>
            
            {/* Logout Button */}
            <button
              onClick={async () => {
                await fetch('/api/auth/logout', { method: 'POST' });
                window.location.href = '/login';
              }}
              className="w-full flex items-center space-x-3 px-4 py-2 text-sm rounded-lg text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>로그아웃</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
