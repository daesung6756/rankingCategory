'use client'

import { useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import AdminToggleCard from '@/components/common/AdminToggleCard'
import AdminUserForm from '@/components/users/AdminUserForm'
import AdminUserSearch from '@/components/users/AdminUserSearch'
import { TableWrap, TableTh, TableTd, TableEmptyTd } from '@/components/common/Table'
import Pagination from '@/components/common/Pagination'
import LoadingButton from '@/components/common/LoadingButton'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import toast from 'react-hot-toast'

interface User {
  _id: string
  email: string
  username: string
  profile: {
    displayName?: string
  }
  role: string
  isActive: boolean
  createdAt: string
}

interface UserFormData {
  email: string
  username: string
  displayName: string
  password?: string
  role: 'user' | 'bronze' | 'silver' | 'gold' | 'diamond' | 'moderator' | 'admin'
  points: number
  warnings: number
  isActive: boolean
  agreedToPrivacyPolicy: boolean
  agreedToTerms: boolean
  agreedToMarketing: boolean
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [searchQuery, setSearchQuery] = useState<any>({})
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)

  const fetchUsers = async (page: number = 1, query: any = {}) => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '5',
        ...query,
      })
      
      const res = await fetch(`/api/admin/users?${params}`)
      const data = await res.json()
      
      setUsers(data.users)
      setCurrentPage(data.pagination.page)
      setTotalPages(data.pagination.totalPages)
    } catch (error) {
      console.error('Failed to fetch users:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (query: any) => {
    setSearchQuery(query)
    fetchUsers(1, query)
  }

  const handlePageChange = (page: number) => {
    fetchUsers(page, searchQuery)
  }

  const handleCreateUser = async (data: UserFormData) => {
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await res.json()

      if (!res.ok) {
        toast.error(result.error || '사용자 생성에 실패했습니다.')
        return
      }

      toast.success('사용자가 성공적으로 생성되었습니다.')
      setIsFormOpen(false)
      // Reset form and fetch users
      fetchUsers(1, searchQuery)
    } catch (error) {
      console.error('Create user error:', error)
      toast.error('사용자 생성 중 오류가 발생했습니다.')
    }
  }

  const handleUpdateUser = async (data: UserFormData) => {
    if (!selectedUser) return

    try {
      const res = await fetch(`/api/admin/users/${selectedUser._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await res.json()

      if (!res.ok) {
        toast.error(result.error || '사용자 수정에 실패했습니다.')
        return
      }

      toast.success('사용자가 성공적으로 수정되었습니다.')
      setSelectedUser(null)
      fetchUsers(currentPage, searchQuery)
    } catch (error) {
      console.error('Update user error:', error)
      toast.error('사용자 수정 중 오류가 발생했습니다.')
    }
  }

  const handleCancelEdit = () => {
    setSelectedUser(null)
  }

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('정말 이 사용자를 삭제하시겠습니까?')) return

    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: 'DELETE',
      })

      const result = await res.json()

      if (!res.ok) {
        toast.error(result.error || '사용자 삭제에 실패했습니다.')
        return
      }

      toast.success('사용자가 삭제되었습니다.')
      fetchUsers(currentPage, searchQuery)
    } catch (error) {
      console.error('Delete user error:', error)
      toast.error('사용자 삭제 중 오류가 발생했습니다.')
    }
  }

  const getRoleName = (role: string) => {
    switch (role) {
      case 'admin': return '최고 관리자'
      case 'moderator': return '관리자'
      case 'diamond': return '다이아'
      case 'gold': return '골드'
      case 'silver': return '실버'
      case 'bronze': return '브론즈'
      case 'user': return '새싹'
      default: return role
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6" dev-tools-id="UsersPage">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">사용자 관리</h1>
        </div>

        {/* Create New User Form */}
        <AdminToggleCard
          title="새 사용자 추가"
          defaultOpen={isFormOpen}
          onToggle={setIsFormOpen}
        >
          <AdminUserForm
            onSubmit={handleCreateUser}
            onSuccess={() => setIsFormOpen(false)}
            submitText="사용자 추가"
          />
        </AdminToggleCard>

        {/* Edit User Form */}
        {selectedUser && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">사용자 수정</h3>
            </div>
            <div className="px-6 py-4">
              <AdminUserForm
                initialData={{
                  email: selectedUser.email,
                  username: selectedUser.username,
                  displayName: selectedUser.profile.displayName || '',
                  role: selectedUser.role as any,
                  isActive: selectedUser.isActive,
                  points: 0,
                  warnings: 0,
                  agreedToPrivacyPolicy: true,
                  agreedToTerms: true,
                  agreedToMarketing: false,
                }}
                onSubmit={handleUpdateUser}
                onCancel={handleCancelEdit}
                submitText="수정"
              />
            </div>
          </div>
        )}

        {/* Search Filter */}
        <AdminUserSearch onSearch={handleSearch} />

        {/* Users Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">사용자 목록</h2>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
          ) : (
            <>
              <TableWrap>
                <thead>
                  <tr>
                    <TableTh>이메일</TableTh>
                    <TableTh>이름</TableTh>
                    <TableTh>필명</TableTh>
                    <TableTh>등급</TableTh>
                    <TableTh>상태</TableTh>
                    <TableTh>가입일</TableTh>
                    <TableTh>액션</TableTh>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {users.length === 0 ? (
                    <TableEmptyTd colSpan={7} message="사용자가 없습니다." />
                  ) : (
                    users.map((user) => (
                      <tr key={user._id} className="hover:bg-gray-50">
                        <TableTd>{user.email}</TableTd>
                        <TableTd>{user.username}</TableTd>
                        <TableTd>{user.profile.displayName || '-'}</TableTd>
                        <TableTd>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            user.role === 'admin' ? 'bg-purple-100 text-purple-800' :
                            user.role === 'moderator' ? 'bg-blue-100 text-blue-800' :
                            user.role === 'diamond' ? 'bg-cyan-100 text-cyan-800' :
                            user.role === 'gold' ? 'bg-yellow-100 text-yellow-800' :
                            user.role === 'silver' ? 'bg-gray-100 text-gray-800' :
                            user.role === 'bronze' ? 'bg-orange-100 text-orange-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {getRoleName(user.role)}
                          </span>
                        </TableTd>
                        <TableTd>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            user.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {user.isActive ? '활동' : '정지'}
                          </span>
                        </TableTd>
                        <TableTd>
                          {format(new Date(user.createdAt), 'PPP', { locale: ko })}
                        </TableTd>
                        <TableTd>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => setSelectedUser(user)}
                              className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                            >
                              수정
                            </button>
                            <button
                              onClick={() => handleDeleteUser(user._id)}
                              className="text-red-600 hover:text-red-800 font-medium text-sm"
                            >
                              삭제
                            </button>
                          </div>
                        </TableTd>
                      </tr>
                    ))
                  )}
                </tbody>
              </TableWrap>

              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
