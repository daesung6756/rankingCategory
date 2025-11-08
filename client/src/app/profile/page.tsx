'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import MainLayout from '@/components/layout/MainLayout'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, Input } from '@/components/ui'
import { usePosts, useCurrentUser, useUpdateProfile } from '@/lib/api'

export default function ProfilePage() {
  const router = useRouter()
  const { data: session } = useSession()
  const { data: userData } = useCurrentUser()
  const { data: postsData } = usePosts({
    author: session?.user?.id,
    sortBy: 'createdAt',
    order: 'desc',
  })
  const updateProfileMutation = useUpdateProfile()

  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    displayName: '',
    bio: '',
  })

  const user = userData?.user
  const myPosts = postsData?.posts || []

  // Redirect if not authenticated
  useEffect(() => {
    if (!session) {
      router.push('/auth/signin?message=로그인이 필요합니다.')
    }
  }, [session, router])

  // Initialize form data
  useEffect(() => {
    if (user) {
      setFormData({
        displayName: user.profile.displayName || '',
        bio: user.profile.bio || '',
      })
    }
  }, [user])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await updateProfileMutation.mutateAsync({
        profile: {
          displayName: formData.displayName,
          bio: formData.bio,
        },
      })
      setIsEditing(false)
    } catch (err) {
      alert('프로필 업데이트에 실패했습니다.')
    }
  }

  if (!session || !user) {
    return null
  }

  // Calculate stats
  const totalViews = myPosts.reduce((sum, post) => sum + (post.viewsCount || 0), 0)
  const totalLikes = myPosts.reduce((sum, post) => sum + (post.likesCount || 0), 0)
  const publishedPosts = myPosts.filter(post => post.status === 'published').length

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <Card className="mb-6">
          <CardContent className="py-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center text-3xl font-bold text-primary-600">
                  {user.profile.displayName?.charAt(0).toUpperCase() || user.username.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    {user.profile.displayName || user.username}
                  </h1>
                  <p className="text-gray-600">@{user.username}</p>
                  <p className="text-sm text-gray-500 mt-1">{user.email}</p>
                </div>
              </div>
              <Button
                variant="secondary"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? '취소' : '프로필 편집'}
              </Button>
            </div>

            {isEditing ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  label="표시 이름"
                  name="displayName"
                  value={formData.displayName}
                  onChange={handleChange}
                  placeholder="표시 이름을 입력하세요"
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    소개
                  </label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    placeholder="자기소개를 입력하세요"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    rows={3}
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    type="submit"
                    isLoading={updateProfileMutation.isPending}
                    disabled={updateProfileMutation.isPending}
                  >
                    저장
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setIsEditing(false)}
                  >
                    취소
                  </Button>
                </div>
              </form>
            ) : (
              <div>
                {user.profile.bio && (
                  <p className="text-gray-700">{user.profile.bio}</p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="py-6 text-center">
              <div className="text-3xl font-bold text-primary-600">{myPosts.length}</div>
              <div className="text-sm text-gray-600 mt-1">전체 게시물</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-6 text-center">
              <div className="text-3xl font-bold text-green-600">{publishedPosts}</div>
              <div className="text-sm text-gray-600 mt-1">게시된 글</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-6 text-center">
              <div className="text-3xl font-bold text-blue-600">{totalViews}</div>
              <div className="text-sm text-gray-600 mt-1">총 조회수</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-6 text-center">
              <div className="text-3xl font-bold text-red-600">{totalLikes}</div>
              <div className="text-sm text-gray-600 mt-1">총 좋아요</div>
            </CardContent>
          </Card>
        </div>

        {/* My Posts */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>내 게시물</CardTitle>
              <Link href="/posts/new">
                <Button size="sm">새 게시물 작성</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {myPosts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 mb-4">작성한 게시물이 없습니다.</p>
                <Link href="/posts/new">
                  <Button>첫 게시물 작성하기</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {myPosts.map((post) => (
                  <div
                    key={post._id}
                    className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {post.category && (
                            <Badge variant="primary">{post.category.name}</Badge>
                          )}
                          <Badge variant="rank" rank={post.calculatedScore.rank}>
                            {post.calculatedScore.rank}위
                          </Badge>
                          <Badge variant={post.status === 'published' ? 'success' : 'default'}>
                            {post.status === 'published' ? '게시됨' : post.status}
                          </Badge>
                        </div>
                        <Link href={`/posts/${post._id}`}>
                          <h3 className="text-lg font-semibold text-gray-900 hover:text-primary-600">
                            {post.title}
                          </h3>
                        </Link>
                        <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                          {post.content}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                          <span>점수 {post.calculatedScore || 0}</span>
                          <span>•</span>
                          <span>조회 {post.viewsCount || 0}</span>
                          <span>•</span>
                          <span>좋아요 {post.likesCount || 0}</span>
                          <span>•</span>
                          <span>{new Date(post.createdAt).toLocaleDateString('ko-KR')}</span>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Link href={`/posts/${post._id}/edit`}>
                          <Button variant="secondary" size="sm">수정</Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
