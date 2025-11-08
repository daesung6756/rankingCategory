import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/authOptions'
import { connectDB } from '@/lib/db/mongodb'
import Notification from '@/lib/models/Notification'
import { markAsRead, markAllAsRead, getUnreadCount, deleteNotification } from '@/lib/notifications'

// GET /api/notifications - 알림 목록 조회
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: '로그인이 필요합니다.' }, { status: 401 })
    }

    const searchParams = request.nextUrl.searchParams
    const limit = parseInt(searchParams.get('limit') || '20')
    const unreadOnly = searchParams.get('unreadOnly') === 'true'

    await connectDB()

    const query: any = { recipient: session.user.id }
    if (unreadOnly) {
      query.isRead = false
    }

    const notifications = await Notification.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate('sender', 'username profile.displayName profile.avatar')
      .populate('post', 'title')
      .lean()

    const unreadCount = await getUnreadCount(session.user.id)

    return NextResponse.json({
      notifications,
      unreadCount,
    })
  } catch (error) {
    console.error('Get notifications error:', error)
    return NextResponse.json(
      { error: '알림 조회 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// PATCH /api/notifications - 알림 읽음 처리
export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: '로그인이 필요합니다.' }, { status: 401 })
    }

    const { notificationId, markAll } = await request.json()

    await connectDB()

    if (markAll) {
      // 모든 알림 읽음 처리
      await markAllAsRead(session.user.id)
      return NextResponse.json({ success: true, message: '모든 알림을 읽음 처리했습니다.' })
    } else if (notificationId) {
      // 특정 알림 읽음 처리
      const notification = await Notification.findById(notificationId)
      if (!notification) {
        return NextResponse.json({ error: '알림을 찾을 수 없습니다.' }, { status: 404 })
      }

      // 권한 확인
      if (String(notification.recipient) !== session.user.id) {
        return NextResponse.json({ error: '권한이 없습니다.' }, { status: 403 })
      }

      await markAsRead(notificationId)
      return NextResponse.json({ success: true, message: '알림을 읽음 처리했습니다.' })
    } else {
      return NextResponse.json(
        { error: 'notificationId 또는 markAll 파라미터가 필요합니다.' },
        { status: 400 }
      )
    }
  } catch (error) {
    console.error('Mark notification as read error:', error)
    return NextResponse.json(
      { error: '알림 읽음 처리 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// DELETE /api/notifications - 알림 삭제
export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: '로그인이 필요합니다.' }, { status: 401 })
    }

    const { notificationId } = await request.json()

    if (!notificationId) {
      return NextResponse.json({ error: 'notificationId가 필요합니다.' }, { status: 400 })
    }

    await connectDB()

    const notification = await Notification.findById(notificationId)
    if (!notification) {
      return NextResponse.json({ error: '알림을 찾을 수 없습니다.' }, { status: 404 })
    }

    // 권한 확인
    if (String(notification.recipient) !== session.user.id) {
      return NextResponse.json({ error: '권한이 없습니다.' }, { status: 403 })
    }

    await deleteNotification(notificationId)

    return NextResponse.json({ success: true, message: '알림이 삭제되었습니다.' })
  } catch (error) {
    console.error('Delete notification error:', error)
    return NextResponse.json(
      { error: '알림 삭제 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
