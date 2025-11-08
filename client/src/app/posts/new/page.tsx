'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import MainLayout from '@/components/layout/MainLayout'
import { Input, Textarea, Button, Card, CardHeader, CardTitle, CardContent } from '@/components/ui'
import ImageUpload from '@/components/upload/ImageUpload'
import { useCategories, useCreatePost } from '@/lib/api'
import { showError, showSuccess } from '@/lib/toast'

export default function NewPostPage() {
  const router = useRouter()
  const { data: session } = useSession()
  const { data: categoriesData } = useCategories({ isActive: true })
  const createPostMutation = useCreatePost()
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    categoryId: '',
    tags: '',
    scores: {} as Record<string, number>,
    images: [] as Array<{ url: string; publicId: string }>,
  })
  const [error, setError] = useState('')

  const categories = categoriesData?.categories || []
  const selectedCategory = categories.find(c => c._id === formData.categoryId)

  // Redirect if not authenticated
  useEffect(() => {
    if (!session) {
      router.push('/auth/signin?message=게시물을 작성하려면 로그인이 필요합니다.')
    }
  }, [session, router])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleScoreChange = (criteriaName: string, value: string) => {
    setFormData({
      ...formData,
      scores: {
        ...formData.scores,
        [criteriaName]: parseInt(value) || 0,
      },
    })
  }

  const handleImageUpload = (imageUrl: string, publicId: string) => {
    if (imageUrl) {
      setFormData({
        ...formData,
        images: [...formData.images, { url: imageUrl, publicId }],
      })
    }
  }

  const handleRemoveImage = (index: number) => {
    setFormData({
      ...formData,
      images: formData.images.filter((_, i) => i !== index),
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!formData.title || !formData.content || !formData.categoryId) {
      setError('제목, 내용, 카테고리를 모두 입력해주세요.')
      return
    }

    // Validate scores
    if (selectedCategory) {
      for (const criteria of selectedCategory.scoringCriteria) {
        const score = formData.scores[criteria.name]
        if (score === undefined || score < 0 || score > criteria.maxScore) {
          setError(`${criteria.name} 점수를 0-${criteria.maxScore} 사이로 입력해주세요.`)
          return
        }
      }
    }

    try {
      const result = await createPostMutation.mutateAsync({
        title: formData.title,
        content: formData.content,
        categoryId: formData.categoryId,
        scores: formData.scores,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
        status: 'published',
        images: formData.images.map((img, index) => ({
          url: img.url,
          order: index,
        })),
      })

      showSuccess('게시물이 작성되었습니다.')
      // Success - redirect to post detail
      router.push(`/posts/${result.post._id}`)
    } catch (err: any) {
      const errorMessage = err.message || '게시물 작성 중 오류가 발생했습니다.'
      setError(errorMessage)
      showError(errorMessage)
    }
  }

  if (!session) {
    return null
  }

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">게시물 작성</h1>
          <p className="text-gray-600">
            카테고리를 선택하고 평가 기준에 따라 점수를 입력해주세요
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>새 게시물</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              {/* Category Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  카테고리 <span className="text-red-500">*</span>
                </label>
                <select
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleChange}
                  className="bg-white w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                >
                  <option value="">카테고리 선택</option>
                  {categories.map((category) => (
                    <option key={category._id} value={category._id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Title */}
              <Input
                label="제목"
                name="title"
                type="text"
                value={formData.title}
                onChange={handleChange}
                placeholder="게시물 제목을 입력하세요"
                required
              />

              {/* Content */}
              <Textarea
                label="내용"
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder="게시물 내용을 작성하세요"
                required
                className="min-h-[200px]"
              />

              {/* Images */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  이미지 (선택사항)
                </label>
                <div className="space-y-4">
                  {formData.images.map((img, index) => (
                    <div key={index} className="relative">
                      <img src={img.url} alt="" className="w-full h-48 object-cover rounded-lg" />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(index)}
                        className="absolute top-2 right-2 p-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                      >
                        삭제
                      </button>
                    </div>
                  ))}
                  {formData.images.length < 5 && (
                    <ImageUpload onUpload={handleImageUpload} type="post" />
                  )}
                  {formData.images.length >= 5 && (
                    <p className="text-sm text-gray-500">최대 5개의 이미지를 업로드할 수 있습니다.</p>
                  )}
                </div>
              </div>

              {/* Scoring Criteria */}
              {selectedCategory && (
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-gray-700">
                    평가 점수 <span className="text-red-500">*</span>
                  </label>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                    {selectedCategory.scoringCriteria.map((criteria) => (
                      <div key={criteria.name} className="flex items-center gap-4">
                        <label className="w-24 text-sm font-medium text-gray-700">
                          {criteria.name}
                        </label>
                        <input
                          type="number"
                          min="0"
                          max={criteria.maxScore}
                          step="0.1"
                          value={formData.scores[criteria.name] || ''}
                          onChange={(e) => handleScoreChange(criteria.name, e.target.value)}
                          className="bg-white flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                          placeholder={`0-${criteria.maxScore}`}
                          required
                        />
                        <span className="text-sm text-gray-500">
                          / {criteria.maxScore}점
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tags */}
              <Input
                label="태그"
                name="tags"
                type="text"
                value={formData.tags}
                onChange={handleChange}
                placeholder="태그1, 태그2, 태그3"
                helperText="쉼표(,)로 구분하여 여러 태그를 입력할 수 있습니다."
              />

              {/* Submit Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  variant="primary"
                  className="flex-1"
                  isLoading={createPostMutation.isPending}
                  disabled={createPostMutation.isPending}
                >
                  게시물 작성
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => router.back()}
                  disabled={createPostMutation.isPending}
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
