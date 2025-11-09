'use client'

import { useState } from 'react'
import LoadingButton from '@/components/common/LoadingButton'

interface UserActionButtonsProps {
  userId: string
  username: string
  onEdit: () => void
  onWarn: () => Promise<void>
  onDelete: () => Promise<void>
  onViewActivity: () => void
}

export default function UserActionButtons({
  userId,
  username,
  onEdit,
  onWarn,
  onDelete,
  onViewActivity,
}: UserActionButtonsProps) {
  const [isWarning, setIsWarning] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleWarn = async () => {
    if (!confirm(`'${username}' 사용자에게 경고를 부여하시겠습니까?\n경고 점수가 1점 증가합니다.`)) return
    
    setIsWarning(true)
    try {
      await onWarn()
    } finally {
      setIsWarning(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm(`'${username}' 사용자를 정말 삭제하시겠습니까?\n이 작업은 되돌릴 수 없습니다.`)) return
    
    setIsDeleting(true)
    try {
      await onDelete()
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="flex items-center justify-center space-x-2" dev-tools-id="UserActionButtons">
      {/* 활동이력 */}
      <button
        onClick={onViewActivity}
        className="px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors border border-blue-200"
        title="활동 이력"
      >
        📊 활동이력
      </button>

      {/* 수정 */}
      <button
        onClick={onEdit}
        className="px-3 py-1.5 text-xs font-medium text-green-700 bg-green-50 hover:bg-green-100 rounded-md transition-colors border border-green-200"
        title="사용자 정보 수정"
      >
        ✏️ 수정
      </button>

      {/* 경고 */}
      <LoadingButton
        onClick={handleWarn}
        loading={isWarning}
        loadingText="경고 중..."
        className="px-3 py-1.5 text-xs font-medium text-orange-700 bg-orange-50 hover:bg-orange-100 rounded-md transition-colors border border-orange-200 disabled:opacity-50"
        title="경고 부여 (경고 점수 +1)"
      >
        ⚠️ 경고
      </LoadingButton>

      {/* 삭제 */}
      <LoadingButton
        onClick={handleDelete}
        loading={isDeleting}
        loadingText="삭제 중..."
        className="px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-md transition-colors border border-red-200 disabled:opacity-50"
        title="사용자 삭제"
      >
        🗑️ 삭제
      </LoadingButton>
    </div>
  )
}
