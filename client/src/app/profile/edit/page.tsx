'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import MainLayout from '@/components/layout/MainLayout'
import { Input, Textarea, Button, Card, CardHeader, CardTitle, CardContent } from '@/components/ui'
import ImageUpload from '@/components/upload/ImageUpload'
import { showError, showSuccess, showPromise } from '@/lib/toast'

export default function ProfileEditPage() {
  const router = useRouter()
  const { data: session, update: updateSession } = useSession()
  const [formData, setFormData] = useState({
    displayName: '',
    bio: '',
    avatar: '',
    avatarPublicId: '',
  })
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!session) {
      router.push('/auth/signin?message=로그인이 필요합니다.')
      return
    }

    // Initialize form with current user data
    setFormData({
      displayName: session.user?.profile?.displayName || session.user?.username || '',
      bio: session.user?.profile?.bio || '',
      avatar: session.user?.profile?.avatar || '',
      avatarPublicId: '',
    })
  }, [session, router])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleImageUpload = (imageUrl: string, publicId: string) => {
    setFormData({
      ...formData,
      avatar: imageUrl,
      avatarPublicId: publicId,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!session) {
      showError('로그인이 필요합니다.')
      return
    }

    setIsLoading(true)

    try {
      await showPromise(
        fetch('/api/user/profile', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            displayName: formData.displayName,
            bio: formData.bio,
            avatar: formData.avatar,
          }),
        }).then(async (res) => {
          if (!res.ok) {
            const data = await res.json()
            throw new Error(data.error || '프로필 업데이트 실패')
          }
          return res.json()
        }),
        {
          loading: '프로필 업데이트 중...',
          success: '프로필이 업데이트되었습니다!',
          error: '프로필 업데이트에 실패했습니다.',
        }
      )

      // Update session
      await updateSession()
      
      // Redirect to home
      router.push('/')
    } catch (error: any) {
      // Error already handled by toast
    } finally {
      setIsLoading(false)
    }
  }

  if (!session) {
    return null
  }

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">프로필 편집</h1>
          <p className="text-gray-600">
            프로필 정보를 수정하세요
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>프로필 정보</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Profile Image */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  프로필 이미지
                </label>
                <ImageUpload
                  onUpload={handleImageUpload}
                  type="profile"
                  currentImage={formData.avatar}
                />
              </div>

              {/* Display Name */}
              <Input
                label="표시 이름"
                name="displayName"
                type="text"
                value={formData.displayName}
                onChange={handleChange}
                placeholder="표시될 이름을 입력하세요"
                required
                helperText="다른 사용자에게 표시될 이름입니다."
              />

              {/* Bio */}
              <Textarea
                label="자기소개"
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                placeholder="자기소개를 입력하세요"
                className="min-h-[120px]"
                helperText="최대 500자까지 입력할 수 있습니다."
              />

              {/* User Info (Read-only) */}
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">사용자명:</span>
                  <span className="font-medium text-gray-900">{session.user?.username}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">이메일:</span>
                  <span className="font-medium text-gray-900">{session.user?.email}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">역할:</span>
                  <span className="font-medium text-gray-900">{session.user?.role}</span>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  variant="primary"
                  className="flex-1"
                  isLoading={isLoading}
                  disabled={isLoading}
                >
                  저장
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => router.back()}
                  disabled={isLoading}
                >
                  취소
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
