import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

interface Notification {
  _id: string
  type: 'comment' | 'reply' | 'like' | 'mention'
  sender: {
    _id: string
    username: string
    profile: {
      displayName?: string
      avatar?: string
    }
  }
  post?: {
    _id: string
    title: string
  }
  comment?: string
  isRead: boolean
  createdAt: string
}

interface NotificationsResponse {
  notifications: Notification[]
  unreadCount: number
}

// 알림 목록 조회
export function useNotifications(unreadOnly = false) {
  return useQuery<NotificationsResponse>({
    queryKey: ['notifications', unreadOnly],
    queryFn: async () => {
      const res = await fetch(`/api/notifications?unreadOnly=${unreadOnly}`)
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || '알림 조회 실패')
      }
      return res.json()
    },
    refetchInterval: 30000, // 30초마다 자동 갱신
  })
}

// 알림 읽음 처리
export function useMarkNotificationAsRead() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (notificationId: string) => {
      const res = await fetch('/api/notifications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notificationId }),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || '알림 읽음 처리 실패')
      }
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
    },
  })
}

// 모든 알림 읽음 처리
export function useMarkAllNotificationsAsRead() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async () => {
      const res = await fetch('/api/notifications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ markAll: true }),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || '알림 읽음 처리 실패')
      }
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
    },
  })
}

// 알림 삭제
export function useDeleteNotification() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (notificationId: string) => {
      const res = await fetch('/api/notifications', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notificationId }),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || '알림 삭제 실패')
      }
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
    },
  })
}
