'use client''use client'



import { useState, useEffect } from 'react'import { useState, useEffect } from 'react'

import { formatDistanceToNow } from 'date-fns'import { formatDistanceToNow } from 'date-fns'

import { ko } from 'date-fns/locale'import { ko } from 'date-fns/locale'

import type { User } from '@shared/types'

interface Stats {

interface Stats {  users: { total: number; active: number }

  users: { total: number; active: number }  posts: { total: number; published: number }

  posts: { total: number; published: number }  comments: { total: number }

  comments: { total: number }  categories: { total: number }

  categories: { total: number }}

}

export default function AdminDashboard() {

export default function AdminDashboard() {  const router = useRouter()

  const [stats, setStats] = useState<Stats | null>(null)  const { data: session, status } = useSession()

  const [recentUsers, setRecentUsers] = useState<User[]>([])  const [stats, setStats] = useState<Stats | null>(null)

  const [users, setUsers] = useState<User[]>([])  const [recentUsers, setRecentUsers] = useState<any[]>([])

  const [loading, setLoading] = useState(true)  const [recentPosts, setRecentPosts] = useState<any[]>([])

  const [activeTab, setActiveTab] = useState<'overview' | 'users'>('overview')  const [users, setUsers] = useState<any[]>([])

  const [loading, setLoading] = useState(true)

  useEffect(() => {  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'posts'>('overview')

    loadStats()

  }, [])  // 관리자 권한 확인

  useEffect(() => {

  const loadStats = async () => {    if (status === 'loading') return

    try {

      setLoading(true)    if (!session || session.user.role !== 'admin') {

      const res = await fetch('/api/admin/stats')      router.push('/?message=관리자 권한이 필요합니다.')

      if (!res.ok) throw new Error('통계 조회 실패')    }

        }, [session, status, router])

      const data = await res.json()

      setStats(data.stats)  // 통계 데이터 로드

      setRecentUsers(data.recentUsers)  useEffect(() => {

    } catch (error: any) {    if (!session || session.user.role !== 'admin') return

      console.error(error)

      alert(error.message || '통계 조회 중 오류가 발생했습니다.')    loadStats()

    } finally {  }, [session])

      setLoading(false)

    }  const loadStats = async () => {

  }    try {

      setLoading(true)

  const loadUsers = async () => {      const res = await fetch('/api/admin/stats')

    try {      if (!res.ok) {

      const res = await fetch('/api/admin/users')        throw new Error('통계 조회 실패')

      if (!res.ok) throw new Error('사용자 목록 조회 실패')      }

            const data = await res.json()

      const data = await res.json()      setStats(data.stats)

      setUsers(data.users)      setRecentUsers(data.recentUsers)

    } catch (error: any) {      setRecentPosts(data.recentPosts)

      console.error(error)    } catch (error: any) {

      alert(error.message || '사용자 목록 조회 중 오류가 발생했습니다.')      showError(error.message || '통계 조회 중 오류가 발생했습니다.')

    }    } finally {

  }      setLoading(false)

    }

  const handleToggleUserStatus = async (userId: string, isActive: boolean) => {  }

    if (!confirm(`사용자를 ${isActive ? '비활성화' : '활성화'} 하시겠습니까?`)) return

      const loadUsers = async () => {

    try {    try {

      const res = await fetch('/api/admin/users', {      const res = await fetch('/api/admin/users')

        method: 'PATCH',      if (!res.ok) {

        headers: { 'Content-Type': 'application/json' },        throw new Error('사용자 목록 조회 실패')

        body: JSON.stringify({ userId, isActive: !isActive }),      }

      })      const data = await res.json()

            setUsers(data.users)

      if (!res.ok) {    } catch (error: any) {

        const data = await res.json()      showError(error.message || '사용자 목록 조회 중 오류가 발생했습니다.')

        throw new Error(data.error || '상태 변경 실패')    }

      }  }

      

      alert('상태가 변경되었습니다.')  const handleChangeUserRole = async (userId: string, role: string) => {

      loadUsers()    try {

    } catch (error: any) {      await showPromise(

      console.error(error)        fetch('/api/admin/users', {

      alert(error.message || '상태 변경에 실패했습니다.')          method: 'PATCH',

    }          headers: { 'Content-Type': 'application/json' },

  }          body: JSON.stringify({ userId, role }),

        }).then(async (res) => {

  if (loading) {          if (!res.ok) {

    return (            const data = await res.json()

      <div className="min-h-screen bg-gray-100 flex items-center justify-center">            throw new Error(data.error || '역할 변경 실패')

        <div className="text-center">          }

          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>          return res.json()

          <p className="mt-4 text-gray-600">데이터를 불러오는 중...</p>        }),

        </div>        {

      </div>          loading: '역할 변경 중...',

    )          success: '역할이 변경되었습니다.',

  }          error: '역할 변경에 실패했습니다.',

        }

  return (      )

    <div className="min-h-screen bg-gray-100">      loadUsers()

      {/* Header */}    } catch (error) {

      <header className="bg-white shadow">      // Error already handled by toast

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">    }

          <h1 className="text-3xl font-bold text-gray-900">관리자 대시보드</h1>  }

          <p className="mt-1 text-sm text-gray-600">사이트 통계 및 관리</p>

        </div>  const handleToggleUserStatus = async (userId: string, isActive: boolean) => {

      </header>    try {

      await showPromise(

      {/* Content */}        fetch('/api/admin/users', {

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">          method: 'PATCH',

        {/* Tabs */}          headers: { 'Content-Type': 'application/json' },

        <div className="mb-6 border-b border-gray-200 bg-white rounded-lg">          body: JSON.stringify({ userId, isActive: !isActive }),

          <nav className="flex space-x-8 px-6">        }).then(async (res) => {

            <button          if (!res.ok) {

              onClick={() => setActiveTab('overview')}            const data = await res.json()

              className={`py-4 px-1 border-b-2 font-medium text-sm ${            throw new Error(data.error || '상태 변경 실패')

                activeTab === 'overview'          }

                  ? 'border-blue-500 text-blue-600'          return res.json()

                  : 'border-transparent text-gray-500 hover:text-gray-700'        }),

              }`}        {

            >          loading: '상태 변경 중...',

              개요          success: '상태가 변경되었습니다.',

            </button>          error: '상태 변경에 실패했습니다.',

            <button        }

              onClick={() => {      )

                setActiveTab('users')      loadUsers()

                if (users.length === 0) loadUsers()    } catch (error) {

              }}      // Error already handled by toast

              className={`py-4 px-1 border-b-2 font-medium text-sm ${    }

                activeTab === 'users'  }

                  ? 'border-blue-500 text-blue-600'

                  : 'border-transparent text-gray-500 hover:text-gray-700'  if (loading || !session) {

              }`}    return (

            >      <MainLayout>

              사용자 관리        <LoadingScreen message="데이터를 불러오는 중..." />

            </button>      </MainLayout>

          </nav>    )

        </div>  }



        {/* Overview Tab */}  return (

        {activeTab === 'overview' && (    <MainLayout>

          <div className="space-y-6">      <div className="max-w-7xl mx-auto">

            {/* Stats Cards */}        <div className="mb-8">

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">          <h1 className="text-3xl font-bold text-gray-900 mb-2">관리자 대시보드</h1>

              {/* Users Card */}          <p className="text-gray-600">사이트 통계 및 관리</p>

              <div className="bg-white overflow-hidden shadow rounded-lg">        </div>

                <div className="p-5">

                  <div className="flex items-center">        {/* Tabs */}

                    <div className="flex-shrink-0">        <div className="mb-6 border-b border-gray-200">

                      <div className="p-3 bg-blue-100 rounded-full">          <nav className="flex space-x-8">

                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">            <button

                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />              onClick={() => setActiveTab('overview')}

                        </svg>              className={`py-4 px-1 border-b-2 font-medium text-sm ${

                      </div>                activeTab === 'overview'

                    </div>                  ? 'border-blue-500 text-blue-600'

                    <div className="ml-5 w-0 flex-1">                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'

                      <dl>              }`}

                        <dt className="text-sm font-medium text-gray-500 truncate">총 사용자</dt>            >

                        <dd className="text-3xl font-bold text-gray-900">{stats?.users.total || 0}</dd>              개요

                        <dd className="text-sm text-green-600">활성: {stats?.users.active || 0}</dd>            </button>

                      </dl>            <button

                    </div>              onClick={() => {

                  </div>                setActiveTab('users')

                </div>                if (users.length === 0) loadUsers()

              </div>              }}

              className={`py-4 px-1 border-b-2 font-medium text-sm ${

              {/* Posts Card */}                activeTab === 'users'

              <div className="bg-white overflow-hidden shadow rounded-lg">                  ? 'border-blue-500 text-blue-600'

                <div className="p-5">                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'

                  <div className="flex items-center">              }`}

                    <div className="flex-shrink-0">            >

                      <div className="p-3 bg-green-100 rounded-full">              사용자 관리

                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">            </button>

                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />          </nav>

                        </svg>        </div>

                      </div>

                    </div>        {/* Overview Tab */}

                    <div className="ml-5 w-0 flex-1">        {activeTab === 'overview' && (

                      <dl>          <div className="space-y-6">

                        <dt className="text-sm font-medium text-gray-500 truncate">총 게시글</dt>            {/* Stats Cards */}

                        <dd className="text-3xl font-bold text-gray-900">{stats?.posts.total || 0}</dd>            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                        <dd className="text-sm text-green-600">게시됨: {stats?.posts.published || 0}</dd>              <Card>

                      </dl>                <CardContent className="p-4 sm:p-6">

                    </div>                  <div className="flex items-center justify-between">

                  </div>                    <div>

                </div>                      <p className="text-sm font-medium text-gray-600">총 사용자</p>

              </div>                      <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stats?.users.total}</p>

                      <p className="text-xs sm:text-sm text-green-600 mt-1">

              {/* Comments Card */}                        활성: {stats?.users.active}

              <div className="bg-white overflow-hidden shadow rounded-lg">                      </p>

                <div className="p-5">                    </div>

                  <div className="flex items-center">                    <div className="p-2 sm:p-3 bg-blue-100 rounded-full">

                    <div className="flex-shrink-0">                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                      <div className="p-3 bg-yellow-100 rounded-full">                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />

                        <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">                      </svg>

                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />                    </div>

                        </svg>                  </div>

                      </div>                </CardContent>

                    </div>              </Card>

                    <div className="ml-5 w-0 flex-1">

                      <dl>              <Card>

                        <dt className="text-sm font-medium text-gray-500 truncate">총 댓글</dt>                <CardContent className="p-4 sm:p-6">

                        <dd className="text-3xl font-bold text-gray-900">{stats?.comments.total || 0}</dd>                  <div className="flex items-center justify-between">

                      </dl>                    <div>

                    </div>                      <p className="text-sm font-medium text-gray-600">총 게시글</p>

                  </div>                      <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stats?.posts.total}</p>

                </div>                      <p className="text-xs sm:text-sm text-green-600 mt-1">

              </div>                        게시됨: {stats?.posts.published}

                      </p>

              {/* Categories Card */}                    </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">                    <div className="p-2 sm:p-3 bg-green-100 rounded-full">

                <div className="p-5">                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                  <div className="flex items-center">                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />

                    <div className="flex-shrink-0">                      </svg>

                      <div className="p-3 bg-purple-100 rounded-full">                    </div>

                        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">                  </div>

                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />                </CardContent>

                        </svg>              </Card>

                      </div>

                    </div>              <Card>

                    <div className="ml-5 w-0 flex-1">                <CardContent className="p-4 sm:p-6">

                      <dl>                  <div className="flex items-center justify-between">

                        <dt className="text-sm font-medium text-gray-500 truncate">카테고리</dt>                    <div>

                        <dd className="text-3xl font-bold text-gray-900">{stats?.categories.total || 0}</dd>                      <p className="text-sm font-medium text-gray-600">총 댓글</p>

                      </dl>                      <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stats?.comments.total}</p>

                    </div>                    </div>

                  </div>                    <div className="p-2 sm:p-3 bg-yellow-100 rounded-full">

                </div>                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">

              </div>                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />

            </div>                      </svg>

                    </div>

            {/* Recent Users */}                  </div>

            <div className="bg-white shadow rounded-lg">                </CardContent>

              <div className="px-6 py-5 border-b border-gray-200">              </Card>

                <h3 className="text-lg font-medium text-gray-900">최근 가입 사용자</h3>

              </div>              <Card>

              <div className="px-6 py-4">                <CardContent className="p-4 sm:p-6">

                <div className="space-y-4">                  <div className="flex items-center justify-between">

                  {recentUsers.map((user) => (                    <div>

                    <div key={user._id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">                      <p className="text-sm font-medium text-gray-600">카테고리</p>

                      <div>                      <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stats?.categories.total}</p>

                        <p className="font-medium text-gray-900">{user.username}</p>                    </div>

                        <p className="text-sm text-gray-500">{user.email}</p>                    <div className="p-2 sm:p-3 bg-purple-100 rounded-full">

                      </div>                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                      <p className="text-xs text-gray-500">                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />

                        {formatDistanceToNow(new Date(user.createdAt), {                      </svg>

                          addSuffix: true,                    </div>

                          locale: ko,                  </div>

                        })}                </CardContent>

                      </p>              </Card>

                    </div>            </div>

                  ))}

                </div>            {/* Recent Activity */}

              </div>            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            </div>              {/* Recent Users */}

          </div>              <Card>

        )}                <CardHeader>

                  <CardTitle>최근 가입 사용자</CardTitle>

        {/* Users Tab */}                </CardHeader>

        {activeTab === 'users' && (                <CardContent>

          <div className="bg-white shadow rounded-lg overflow-hidden">                  <div className="space-y-4">

            <div className="px-6 py-5 border-b border-gray-200">                    {recentUsers.map((user) => (

              <h3 className="text-lg font-medium text-gray-900">사용자 목록</h3>                      <div key={user._id} className="flex items-center justify-between">

            </div>                        <div>

            <div className="overflow-x-auto">                          <p className="font-medium text-gray-900">{user.username}</p>

              <table className="min-w-full divide-y divide-gray-200">                          <p className="text-sm text-gray-500">{user.email}</p>

                <thead className="bg-gray-50">                        </div>

                  <tr>                        <p className="text-xs text-gray-500">

                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">사용자</th>                          {formatDistanceToNow(new Date(user.createdAt), {

                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">이메일</th>                            addSuffix: true,

                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">역할</th>                            locale: ko,

                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">상태</th>                          })}

                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">가입일</th>                        </p>

                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">관리</th>                      </div>

                  </tr>                    ))}

                </thead>                  </div>

                <tbody className="bg-white divide-y divide-gray-200">                </CardContent>

                  {users.map((user) => (              </Card>

                    <tr key={user._id}>

                      <td className="px-6 py-4 whitespace-nowrap">              {/* Recent Posts */}

                        <div className="text-sm font-medium text-gray-900">{user.username}</div>              <Card>

                      </td>                <CardHeader>

                      <td className="px-6 py-4 whitespace-nowrap">                  <CardTitle>최근 게시글</CardTitle>

                        <div className="text-sm text-gray-500">{user.email}</div>                </CardHeader>

                      </td>                <CardContent>

                      <td className="px-6 py-4 whitespace-nowrap">                  <div className="space-y-4">

                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${                    {recentPosts.map((post: any) => (

                          user.role === 'admin' ? 'bg-red-100 text-red-800' :                      <div key={post._id} className="flex items-start justify-between">

                          user.role === 'moderator' ? 'bg-yellow-100 text-yellow-800' :                        <div className="flex-1">

                          'bg-green-100 text-green-800'                          <p className="font-medium text-gray-900 line-clamp-1">{post.title}</p>

                        }`}>                          <p className="text-sm text-gray-500">

                          {user.role}                            {typeof post.author === 'object' && post.author?.username} •{' '}

                        </span>                            {typeof post.category === 'object' && post.category?.name}

                      </td>                          </p>

                      <td className="px-6 py-4 whitespace-nowrap">                        </div>

                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${                        <p className="text-xs text-gray-500 whitespace-nowrap ml-2">

                          user.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'                          {formatDistanceToNow(new Date(post.createdAt), {

                        }`}>                            addSuffix: true,

                          {user.isActive ? '활성' : '비활성'}                            locale: ko,

                        </span>                          })}

                      </td>                        </p>

                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">                      </div>

                        {new Date(user.createdAt).toLocaleDateString('ko-KR')}                    ))}

                      </td>                  </div>

                      <td className="px-6 py-4 whitespace-nowrap text-sm">                </CardContent>

                        <button              </Card>

                          onClick={() => handleToggleUserStatus(user._id, user.isActive)}            </div>

                          className={`${          </div>

                            user.isActive ? 'text-red-600 hover:text-red-900' : 'text-green-600 hover:text-green-900'        )}

                          } font-medium`}

                        >        {/* Users Tab */}

                          {user.isActive ? '비활성화' : '활성화'}        {activeTab === 'users' && (

                        </button>          <Card>

                      </td>            <CardHeader>

                    </tr>              <CardTitle>사용자 관리</CardTitle>

                  ))}            </CardHeader>

                </tbody>            <CardContent>

              </table>              {/* Desktop Table View */}

            </div>              <div className="hidden md:block overflow-x-auto">

          </div>                <table className="w-full">

        )}                  <thead>

      </main>                    <tr className="border-b border-gray-200">

    </div>                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">사용자명</th>

  )                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">이메일</th>

}                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">역할</th>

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
