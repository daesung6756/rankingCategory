'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import MainLayout from '@/components/layout/MainLayout'
import { Card, CardHeader, CardTitle, CardContent, LoadingScreen } from '@/components/ui'
import { showError, showSuccess, showPromise } from '@/lib/toast'
import { formatDistanceToNow } from 'date-fns'
import { ko } from 'date-fns/locale'

interface Stats {
  users: { total: number; active: number }
  posts: { total: number; published: number }
  comments: { total: number }
  categories: { total: number }
}

export default function AdminDashboard() {
  const router = useRouter()
  const { data: session, status } = useSession()
  const [stats, setStats] = useState<Stats | null>(null)
  const [recentUsers, setRecentUsers] = useState<any[]>([])
  const [recentPosts, setRecentPosts] = useState<any[]>([])
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'posts'>('overview')

  // 관리자 권한 확인
  useEffect(() => {
    if (status === 'loading') return

    if (!session || session.user.role !== 'admin') {
      router.push('/?message=관리자 권한이 필요합니다.')
    }
  }, [session, status, router])

  // 통계 데이터 로드
  useEffect(() => {
    if (!session || session.user.role !== 'admin') return

    loadStats()
  }, [session])

  const loadStats = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/admin/stats')
      if (!res.ok) {
        throw new Error('통계 조회 실패')
      }
      const data = await res.json()
      setStats(data.stats)
      setRecentUsers(data.recentUsers)
      setRecentPosts(data.recentPosts)
    } catch (error: any) {
      showError(error.message || '통계 조회 중 오류가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  const loadUsers = async () => {
    try {
      const res = await fetch('/api/admin/users')
      if (!res.ok) {
        throw new Error('사용자 목록 조회 실패')
      }
      const data = await res.json()
      setUsers(data.users)
    } catch (error: any) {
      showError(error.message || '사용자 목록 조회 중 오류가 발생했습니다.')
    }
  }

  const handleChangeUserRole = async (userId: string, role: string) => {
    try {
      await showPromise(
        fetch('/api/admin/users', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId, role }),
        }).then(async (res) => {
          if (!res.ok) {
            const data = await res.json()
            throw new Error(data.error || '역할 변경 실패')
          }
          return res.json()
        }),
        {
          loading: '역할 변경 중...',
          success: '역할이 변경되었습니다.',
          error: '역할 변경에 실패했습니다.',
        }
      )
      loadUsers()
    } catch (error) {
      // Error already handled by toast
    }
  }

  const handleToggleUserStatus = async (userId: string, isActive: boolean) => {
    try {
      await showPromise(
        fetch('/api/admin/users', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId, isActive: !isActive }),
        }).then(async (res) => {
          if (!res.ok) {
            const data = await res.json()
            throw new Error(data.error || '상태 변경 실패')
          }
          return res.json()
        }),
        {
          loading: '상태 변경 중...',
          success: '상태가 변경되었습니다.',
          error: '상태 변경에 실패했습니다.',
        }
      )
      loadUsers()
    } catch (error) {
      // Error already handled by toast
    }
  }

  if (loading || !session) {
    return (
      <MainLayout>
        <LoadingScreen message="데이터를 불러오는 중..." />
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">관리자 대시보드</h1>
          <p className="text-gray-600">사이트 통계 및 관리</p>
        </div>

        {/* Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'overview'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              개요
            </button>
            <button
              onClick={() => {
                setActiveTab('users')
                if (users.length === 0) loadUsers()
              }}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'users'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              사용자 관리
            </button>
          </nav>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">총 사용자</p>
                      <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stats?.users.total}</p>
                      <p className="text-xs sm:text-sm text-green-600 mt-1">
                        활성: {stats?.users.active}
                      </p>
                    </div>
                    <div className="p-2 sm:p-3 bg-blue-100 rounded-full">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">총 게시글</p>
                      <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stats?.posts.total}</p>
                      <p className="text-xs sm:text-sm text-green-600 mt-1">
                        게시됨: {stats?.posts.published}
                      </p>
                    </div>
                    <div className="p-2 sm:p-3 bg-green-100 rounded-full">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">총 댓글</p>
                      <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stats?.comments.total}</p>
                    </div>
                    <div className="p-2 sm:p-3 bg-yellow-100 rounded-full">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">카테고리</p>
                      <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stats?.categories.total}</p>
                    </div>
                    <div className="p-2 sm:p-3 bg-purple-100 rounded-full">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                      </svg>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Users */}
              <Card>
                <CardHeader>
                  <CardTitle>최근 가입 사용자</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentUsers.map((user) => (
                      <div key={user._id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">{user.username}</p>
                          <p className="text-sm text-gray-500">{user.email}</p>
                        </div>
                        <p className="text-xs text-gray-500">
                          {formatDistanceToNow(new Date(user.createdAt), {
                            addSuffix: true,
                            locale: ko,
                          })}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Posts */}
              <Card>
                <CardHeader>
                  <CardTitle>최근 게시글</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentPosts.map((post: any) => (
                      <div key={post._id} className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 line-clamp-1">{post.title}</p>
                          <p className="text-sm text-gray-500">
                            {typeof post.author === 'object' && post.author?.username} •{' '}
                            {typeof post.category === 'object' && post.category?.name}
                          </p>
                        </div>
                        <p className="text-xs text-gray-500 whitespace-nowrap ml-2">
                          {formatDistanceToNow(new Date(post.createdAt), {
                            addSuffix: true,
                            locale: ko,
                          })}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <Card>
            <CardHeader>
              <CardTitle>사용자 관리</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">사용자명</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">이메일</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">역할</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">상태</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">작업</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user._id} className="border-b border-gray-100">
                        <td className="py-3 px-4">{user.username}</td>
                        <td className="py-3 px-4 text-sm text-gray-600">{user.email}</td>
                        <td className="py-3 px-4">
                          <select
                            value={user.role}
                            onChange={(e) => handleChangeUserRole(user._id, e.target.value)}
                            className="text-sm border border-gray-300 rounded px-2 py-1"
                            disabled={user._id === session?.user.id}
                          >
                            <option value="user">사용자</option>
                            <option value="moderator">운영자</option>
                            <option value="admin">관리자</option>
                          </select>
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                              user.isActive
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {user.isActive ? '활성' : '비활성'}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <button
                            onClick={() => handleToggleUserStatus(user._id, user.isActive)}
                            disabled={user._id === session?.user.id}
                            className="text-sm text-blue-600 hover:text-blue-700 disabled:opacity-50"
                          >
                            {user.isActive ? '비활성화' : '활성화'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden space-y-4">
                {users.map((user) => (
                  <div key={user._id} className="border border-gray-200 rounded-lg p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{user.username}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                      </div>
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                          user.isActive
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {user.isActive ? '활성' : '비활성'}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <label className="text-sm font-medium text-gray-600 w-16">역할:</label>
                      <select
                        value={user.role}
                        onChange={(e) => handleChangeUserRole(user._id, e.target.value)}
                        className="flex-1 text-sm border border-gray-300 rounded px-2 py-1"
                        disabled={user._id === session?.user.id}
                      >
                        <option value="user">사용자</option>
                        <option value="moderator">운영자</option>
                        <option value="admin">관리자</option>
                      </select>
                    </div>

                    <button
                      onClick={() => handleToggleUserStatus(user._id, user.isActive)}
                      disabled={user._id === session?.user.id}
                      className="w-full py-2 text-sm text-blue-600 hover:text-blue-700 disabled:opacity-50 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      {user.isActive ? '비활성화' : '활성화'}
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </MainLayout>
  )
}
