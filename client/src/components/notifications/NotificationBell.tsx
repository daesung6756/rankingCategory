'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { formatDistanceToNow } from 'date-fns'
import { ko } from 'date-fns/locale'
import {
  useNotifications,
  useMarkNotificationAsRead,
  useMarkAllNotificationsAsRead,
  useDeleteNotification,
} from '@/lib/api'
import { showError, showSuccess } from '@/lib/toast'

export default function NotificationBell() {
  const { data: session } = useSession()
  const [isOpen, setIsOpen] = useState(false)
  const { data } = useNotifications()
  const markAsReadMutation = useMarkNotificationAsRead()
  const markAllAsReadMutation = useMarkAllNotificationsAsRead()
  const deleteNotificationMutation = useDeleteNotification()

  if (!session) {
    return null
  }

  const notifications = data?.notifications || []
  const unreadCount = data?.unreadCount || 0

  const handleNotificationClick = async (notificationId: string, postId?: string) => {
    try {
      await markAsReadMutation.mutateAsync(notificationId)
      setIsOpen(false)
      // 게시글로 이동 (Link로 처리됨)
    } catch (error: any) {
      showError(error.message || '알림 읽음 처리 실패')
    }
  }

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsReadMutation.mutateAsync()
      showSuccess('모든 알림을 읽음 처리했습니다.')
    } catch (error: any) {
      showError(error.message || '알림 읽음 처리 실패')
    }
  }

  const handleDelete = async (e: React.MouseEvent, notificationId: string) => {
    e.preventDefault()
    e.stopPropagation()

    try {
      await deleteNotificationMutation.mutateAsync(notificationId)
      showSuccess('알림이 삭제되었습니다.')
    } catch (error: any) {
      showError(error.message || '알림 삭제 실패')
    }
  }

  const getNotificationText = (notification: any) => {
    const senderName = notification.sender?.profile?.displayName || notification.sender?.username || '누군가'
    
    switch (notification.type) {
      case 'comment':
        return `${senderName}님이 게시글에 댓글을 남겼습니다.`
      case 'reply':
        return `${senderName}님이 댓글에 답글을 남겼습니다.`
      case 'like':
        return `${senderName}님이 게시글에 좋아요를 눌렀습니다.`
      case 'mention':
        return `${senderName}님이 댓글에서 회원님을 언급했습니다.`
      default:
        return '새로운 알림이 있습니다.'
    }
  }

  return (
    <div className="relative">
      {/* Bell Icon */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors"
        aria-label="알림"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>
        
        {/* Unread Badge */}
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />

          {/* Notification Panel */}
          <div className="absolute right-0 mt-2 w-96 max-w-[calc(100vw-2rem)] bg-white rounded-lg shadow-xl border border-gray-200 z-20 max-h-128 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="font-semibold text-gray-900">알림</h3>
              {unreadCount > 0 && (
                <button
                  onClick={handleMarkAllAsRead}
                  disabled={markAllAsReadMutation.isPending}
                  className="text-sm text-blue-600 hover:text-blue-700 disabled:opacity-50"
                >
                  모두 읽음
                </button>
              )}
            </div>

            {/* Notifications List */}
            <div className="overflow-y-auto flex-1">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  <p>알림이 없습니다.</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {notifications.map((notification) => (
                    <Link
                      key={notification._id}
                      href={`/posts/${notification.post?._id}`}
                      onClick={() => handleNotificationClick(notification._id, notification.post?._id)}
                      className={`block p-3 sm:p-4 hover:bg-gray-50 transition-colors ${
                        !notification.isRead ? 'bg-blue-50' : ''
                      }`}
                    >
                      <div className="flex items-start gap-2 sm:gap-3">
                        {/* Avatar */}
                        <div className="shrink-0">
                          {notification.sender?.profile?.avatar ? (
                            <img
                              src={notification.sender.profile.avatar}
                              alt=""
                              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover"
                            />
                          ) : (
                            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-300 flex items-center justify-center text-white font-semibold text-sm">
                              {notification.sender?.username?.[0]?.toUpperCase() || '?'}
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <p className="text-xs sm:text-sm text-gray-900 break-words">
                            {getNotificationText(notification)}
                          </p>
                          {notification.post && (
                            <p className="text-xs sm:text-sm text-gray-600 truncate mt-1">
                              {notification.post.title}
                            </p>
                          )}
                          <p className="text-xs text-gray-500 mt-1">
                            {formatDistanceToNow(new Date(notification.createdAt), {
                              addSuffix: true,
                              locale: ko,
                            })}
                          </p>
                        </div>

                        {/* Delete Button */}
                        <button
                          onClick={(e) => handleDelete(e, notification._id)}
                          disabled={deleteNotificationMutation.isPending}
                          className="shrink-0 p-1 text-gray-400 hover:text-red-600 transition-colors"
                          aria-label="삭제"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        </button>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
