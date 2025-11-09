'use client'

import { useState } from 'react'
import { z } from 'zod'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import Checkbox from '@/components/ui/Checkbox'
import Button from '@/components/ui/Button'

const userFormSchema = z.object({
  email: z.string().email('유효한 이메일을 입력해주세요'),
  username: z.string().min(3, '이름은 최소 3자 이상이어야 합니다').max(20, '이름은 최대 20자까지 가능합니다'),
  displayName: z.string().min(2, '필명은 최소 2자 이상이어야 합니다').max(30, '필명은 최대 30자까지 가능합니다'),
  password: z.string().min(8, '비밀번호는 최소 8자 이상이어야 합니다').optional().or(z.literal('')),
  passwordConfirm: z.string().optional().or(z.literal('')),
  role: z.enum(['user', 'bronze', 'silver', 'gold', 'diamond', 'moderator', 'admin']),
  points: z.number().min(0, '포인트는 0 이상이어야 합니다').default(0),
  warnings: z.number().min(0, '경고는 0 이상이어야 합니다').default(0),
  isActive: z.boolean().default(true),
  agreedToPrivacyPolicy: z.boolean().refine((val) => val === true, {
    message: '개인정보처리방침에 동의해주세요'
  }),
  agreedToTerms: z.boolean().refine((val) => val === true, {
    message: '이용약관에 동의해주세요'
  }),
  agreedToMarketing: z.boolean().default(false),
}).refine((data) => {
  if (data.password && data.password !== data.passwordConfirm) {
    return false
  }
  return true
}, {
  message: '비밀번호가 일치하지 않습니다',
  path: ['passwordConfirm']
})

type UserFormData = z.infer<typeof userFormSchema>

interface AdminUserFormProps {
  initialData?: Partial<UserFormData>
  onSubmit: (data: UserFormData) => Promise<void>
  onCancel?: () => void
  onSuccess?: () => void
  submitText?: string
}

export default function AdminUserForm({ 
  initialData, 
  onSubmit,
  onCancel,
  onSuccess,
  submitText = '사용자 추가' 
}: AdminUserFormProps) {
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<keyof UserFormData, string>>>({})
  const [formData, setFormData] = useState<Partial<UserFormData>>({
    email: initialData?.email || '',
    username: initialData?.username || '',
    displayName: initialData?.displayName || '',
    password: '',
    passwordConfirm: '',
    role: initialData?.role || 'user',
    points: initialData?.points || 0,
    warnings: initialData?.warnings || 0,
    isActive: initialData?.isActive !== undefined ? initialData.isActive : true,
    agreedToPrivacyPolicy: initialData?.agreedToPrivacyPolicy || false,
    agreedToTerms: initialData?.agreedToTerms || false,
    agreedToMarketing: initialData?.agreedToMarketing || false,
  })

  const handleChange = (field: keyof UserFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    setLoading(true)

    try {
      // Validate with Zod
      const validatedData = userFormSchema.parse(formData)
      await onSubmit(validatedData)
      
      // Reset form on success (only for create mode)
      if (!initialData && onSuccess) {
        setFormData({
          email: '',
          username: '',
          displayName: '',
          password: '',
          passwordConfirm: '',
          role: 'user',
          points: 0,
          warnings: 0,
          isActive: true,
          agreedToPrivacyPolicy: false,
          agreedToTerms: false,
          agreedToMarketing: false,
        })
        onSuccess()
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Partial<Record<keyof UserFormData, string>> = {}
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0] as keyof UserFormData] = err.message
          }
        })
        setErrors(newErrors)
      }
    } finally {
      setLoading(false)
    }
  }

  // Check if form is valid
  const isFormValid = () => {
    try {
      userFormSchema.parse(formData)
      return true
    } catch {
      return false
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" dev-tools-id="AdminUserForm">
      {/* Email */}
      <Input
        label="이메일"
        type="email"
        value={formData.email as string}
        onChange={(e) => handleChange('email', e.target.value)}
        error={errors.email}
        placeholder="user@example.com"
        required
      />

      {/* Username */}
      <Input
        label="이름"
        value={formData.username as string}
        onChange={(e) => handleChange('username', e.target.value)}
        error={errors.username}
        placeholder="홍길동"
        required
      />

      {/* Display Name */}
      <Input
        label="필명"
        value={formData.displayName as string}
        onChange={(e) => handleChange('displayName', e.target.value)}
        error={errors.displayName}
        placeholder="아바타에 표시될 이름"
        required
      />

      {/* Password */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="비밀번호"
          type="password"
          value={formData.password as string}
          onChange={(e) => handleChange('password', e.target.value)}
          error={errors.password}
          placeholder={initialData ? '변경하려면 입력' : '8자 이상'}
          required={!initialData}
        />

        <Input
          label="비밀번호 확인"
          type="password"
          value={formData.passwordConfirm as string}
          onChange={(e) => handleChange('passwordConfirm', e.target.value)}
          error={errors.passwordConfirm}
          placeholder="비밀번호 재입력"
          required={!initialData}
        />
      </div>

      {/* Role, Status & Points */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Select
          label="등급"
          value={formData.role}
          onChange={(e) => handleChange('role', e.target.value as UserFormData['role'])}
        >
          <option value="user">새싹</option>
          <option value="bronze">브론즈</option>
          <option value="silver">실버</option>
          <option value="gold">골드</option>
          <option value="diamond">다이아</option>
          <option value="moderator">관리자</option>
          <option value="admin">최고 관리자</option>
        </Select>

        <Select
          label="상태"
          value={formData.isActive ? 'true' : 'false'}
          onChange={(e) => handleChange('isActive', e.target.value === 'true')}
        >
          <option value="true">활동</option>
          <option value="false">정지</option>
        </Select>

        <Input
          label="포인트"
          type="number"
          value={formData.points?.toString() || '0'}
          onChange={(e) => handleChange('points', parseInt(e.target.value) || 0)}
          error={errors.points}
          min="0"
        />
      </div>

      {/* Warnings */}
      <Input
        label="경고 점수"
        type="number"
        value={formData.warnings?.toString() || '0'}
        onChange={(e) => handleChange('warnings', parseInt(e.target.value) || 0)}
        error={errors.warnings}
        helperText="경고가 누적되면 계정이 제한될 수 있습니다."
        min="0"
      />

      {/* Agreements */}
      <div className="space-y-3 pt-4 border-t border-gray-200">
        <Checkbox
          label="개인정보처리방침에 동의합니다"
          checked={formData.agreedToPrivacyPolicy}
          onChange={(e) => handleChange('agreedToPrivacyPolicy', e.target.checked)}
          error={errors.agreedToPrivacyPolicy}
          required
        />

        <Checkbox
          label="이용약관에 동의합니다"
          checked={formData.agreedToTerms}
          onChange={(e) => handleChange('agreedToTerms', e.target.checked)}
          error={errors.agreedToTerms}
          required
        />

        <Checkbox
          label="마케팅 광고 정보 활용에 동의합니다 (선택)"
          checked={formData.agreedToMarketing}
          onChange={(e) => handleChange('agreedToMarketing', e.target.checked)}
        />
      </div>

      {/* Submit Button */}
      <div className="pt-4 flex gap-3">
        {onCancel && (
          <Button
            type="button"
            onClick={onCancel}
            variant="secondary"
            className="flex-1"
          >
            취소
          </Button>
        )}
        <Button
          type="submit"
          variant="primary"
          isLoading={loading}
          disabled={!isFormValid()}
          className={onCancel ? 'flex-1' : 'w-full'}
        >
          {submitText}
        </Button>
      </div>
    </form>
  )
}
