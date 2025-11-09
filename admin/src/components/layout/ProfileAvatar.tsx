'use client'

interface ProfileAvatarProps {
  name: string
  email: string
  initial?: string
}

export default function ProfileAvatar({ name, email, initial }: ProfileAvatarProps) {
  const displayInitial = initial || (name && name.charAt(0).toUpperCase()) || '?'

  return (
    <div className="flex items-center space-x-3 px-4 py-3 rounded-lg bg-gray-50">
      <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-400 rounded-full flex items-center justify-center flex-shrink-0">
        <span className="text-white font-semibold text-sm">{displayInitial}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{name || '사용자'}</p>
        <p className="text-xs text-gray-500 truncate">{email || '이메일 없음'}</p>
      </div>
    </div>
  )
}
