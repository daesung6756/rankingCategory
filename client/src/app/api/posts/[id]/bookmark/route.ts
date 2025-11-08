import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/authOptions'
import { connectDB } from '@/lib/db/mongodb'
import Bookmark from '@/lib/models/Bookmark'
import Post from '@/lib/models/Post'

interface RouteParams {
  params: {
    id: string
  }
}

// POST /api/posts/[id]/bookmark - 북마크 토글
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

    // Check if already bookmarked
    const existingBookmark = await Bookmark.findOne({
      user: session.user.id,
      post: postId,
    })

    if (existingBookmark) {
      // Remove bookmark
      await existingBookmark.deleteOne()

      return NextResponse.json({
        message: '북마크가 해제되었습니다.',
        isBookmarked: false,
      })
    } else {
      // Add bookmark
      await Bookmark.create({
        user: session.user.id,
        post: postId,
      })

      return NextResponse.json({
        message: '북마크에 추가되었습니다.',
        isBookmarked: true,
      })
    }
  } catch (error) {
    console.error('Toggle bookmark error:', error)
    return NextResponse.json(
      { error: '북마크 처리 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// GET /api/posts/[id]/bookmark - 북마크 상태 확인
export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ isBookmarked: false })
    }

    await connectDB()

    const bookmark = await Bookmark.findOne({
      user: session.user.id,
      post: params.id,
    })

    return NextResponse.json({ isBookmarked: !!bookmark })
  } catch (error) {
    console.error('Get bookmark status error:', error)
    return NextResponse.json(
      { error: '북마크 상태 확인 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
