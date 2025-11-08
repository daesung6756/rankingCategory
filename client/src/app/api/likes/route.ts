import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/authOptions'
import { connectDB } from '@/lib/db/mongodb'
import Like from '@/lib/models/Like'

// GET /api/likes - 내가 좋아요한 게시물 목록
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      )
    }

    await connectDB()

    const { searchParams } = new URL(req.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const skip = (page - 1) * limit

    const [likes, total] = await Promise.all([
      Like.find({ user: session.user.id })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate({
          path: 'post',
          populate: [
            { path: 'author', select: 'username profile.displayName profile.avatar' },
            { path: 'category', select: 'name slug' },
          ],
        }),
      Like.countDocuments({ user: session.user.id }),
    ])

    // Filter out likes where post was deleted
    const validLikes = likes.filter(like => like.post != null)

    return NextResponse.json({
      likes: validLikes,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Get likes error:', error)
    return NextResponse.json(
      { error: '좋아요 목록 조회 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
