'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ReactNode } from 'react'

interface SidebarProps {
  children?: ReactNode
}

interface SidebarItem {
  label: string
  href: string
  icon?: ReactNode
}

const sidebarItems: SidebarItem[] = [
  {
    label: '전체 카테고리',
    href: '/categories',
  },
  {
    label: '인기 게시물',
    href: '/posts/popular',
  },
  {
    label: '최신 게시물',
    href: '/posts/latest',
  },
  {
    label: '내 게시물',
    href: '/posts/my',
  },
]

export default function Sidebar({ children }: SidebarProps) {
  const pathname = usePathname()

  const isActive = (href: string) => pathname === href

  return (
    <aside dev-tools-id="Sidebar" className="bg-white w-64 min-h-screen border-r border-gray-200 p-4">
      <nav className="space-y-1">
        {sidebarItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`
              flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors
              ${
                isActive(item.href)
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }
            `}
          >
            {item.icon && <span className="mr-3">{item.icon}</span>}
            {item.label}
          </Link>
        ))}
      </nav>

      {children && (
        <div className="mt-8 pt-8 border-t border-gray-200">
          {children}
        </div>
      )}
    </aside>
  )
}
