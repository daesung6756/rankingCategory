import Notification, { NotificationType } from '@/lib/models/Notification'
import mongoose from 'mongoose'

interface CreateNotificationParams {
  recipientId: string
  senderId: string
  type: NotificationType
  postId?: string
  commentId?: string
}

export async function createNotification({
  recipientId,
  senderId,
  type,
  postId,
  commentId,
}: CreateNotificationParams) {
  try {
    // 자기 자신에게는 알림을 보내지 않음
    if (recipientId === senderId) {
      return null
    }

    // 중복 알림 방지 (최근 1분 이내 동일한 알림)
    const recentNotification = await Notification.findOne({
      recipient: recipientId,
      sender: senderId,
      type,
      post: postId,
      comment: commentId,
      createdAt: { $gte: new Date(Date.now() - 60000) }, // 1분 이내
    })

    if (recentNotification) {
      return recentNotification
    }

    // 알림 생성
    const notification = await Notification.create({
      recipient: recipientId,
      sender: senderId,
      type,
      post: postId ? new mongoose.Types.ObjectId(postId) : undefined,
      comment: commentId ? new mongoose.Types.ObjectId(commentId) : undefined,
    })

    return notification
  } catch (error) {
    console.error('Create notification error:', error)
    return null
  }
}

export async function markAsRead(notificationId: string) {
  try {
    await Notification.findByIdAndUpdate(notificationId, { isRead: true })
    return true
  } catch (error) {
    console.error('Mark notification as read error:', error)
    return false
  }
}

export async function markAllAsRead(userId: string) {
  try {
    await Notification.updateMany(
      { recipient: userId, isRead: false },
      { isRead: true }
    )
    return true
  } catch (error) {
    console.error('Mark all notifications as read error:', error)
    return false
  }
}

export async function getUnreadCount(userId: string) {
  try {
    const count = await Notification.countDocuments({
      recipient: userId,
      isRead: false,
    })
    return count
  } catch (error) {
    console.error('Get unread count error:', error)
    return 0
  }
}

export async function deleteNotification(notificationId: string) {
  try {
    await Notification.findByIdAndDelete(notificationId)
    return true
  } catch (error) {
    console.error('Delete notification error:', error)
    return false
  }
}
