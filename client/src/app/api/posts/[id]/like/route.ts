import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/authOptions'
import { connectDB } from '@/lib/db/mongodb'
import Like from '@/lib/models/Like'
import Post from '@/lib/models/Post'
import { createNotification } from '@/lib/notifications'

interface RouteParams {
  params: {
    id: string
  }
}

// POST /api/posts/[id]/like - 좋아요 토글
export async function POST(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      )
    }

    await connectDB()

    const postId = params.id

    // Check if post exists
    const post = await Post.findById(postId)
    if (!post) {
      return NextResponse.json(
        { error: '게시물을 찾을 수 없습니다.' },
        { status: 404 }
      )
    }

    // Check if already liked
    const existingLike = await Like.findOne({
      user: session.user.id,
      post: postId,
    })

    if (existingLike) {
      // Unlike
      await existingLike.deleteOne()
      post.likesCount = Math.max(0, post.likesCount - 1)
      await post.save()

      return NextResponse.json({
        message: '좋아요가 취소되었습니다.',
        isLiked: false,
        likesCount: post.likesCount,
      })
    } else {
      // Like
      await Like.create({
        user: session.user.id,
        post: postId,
      })
      post.likesCount += 1
      await post.save()

      // 알림 생성 (게시글 작성자에게)
      const postWithAuthor = await Post.findById(postId).populate('author')
      if (postWithAuthor && typeof postWithAuthor.author === 'object') {
        await createNotification({
          recipientId: String(postWithAuthor.author._id),
          senderId: session.user.id,
          type: 'like',
          postId: postId,
        })
      }

      return NextResponse.json({
        message: '좋아요를 눌렀습니다.',
        isLiked: true,
        likesCount: post.likesCount,
      })
    }
  } catch (error) {
    console.error('Toggle like error:', error)
    return NextResponse.json(
      { error: '좋아요 처리 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// GET /api/posts/[id]/like - 좋아요 상태 확인
export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ isLiked: false })
    }

    await connectDB()

    const like = await Like.findOne({
      user: session.user.id,
      post: params.id,
    })

    return NextResponse.json({ isLiked: !!like })
  } catch (error) {
    console.error('Get like status error:', error)
    return NextResponse.json(
      { error: '좋아요 상태 확인 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
