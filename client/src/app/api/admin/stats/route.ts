import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/authOptions'
import { connectDB } from '@/lib/db/mongodb'
import User from '@/lib/models/User'
import Post from '@/lib/models/Post'
import Comment from '@/lib/models/Comment'
import Category from '@/lib/models/Category'

// GET /api/admin/stats - 통계 조회 (관리자 전용)
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'admin') {
      return NextResponse.json(
        { error: '관리자 권한이 필요합니다.' },
        { status: 403 }
      )
    }

    await connectDB()

    // 통계 데이터 수집
    const [
      totalUsers,
      totalPosts,
      totalComments,
      totalCategories,
      activeUsers,
      publishedPosts,
      recentUsers,
      recentPosts,
    ] = await Promise.all([
      User.countDocuments(),
      Post.countDocuments(),
      Comment.countDocuments({ isDeleted: false }),
      Category.countDocuments(),
      User.countDocuments({ isActive: true }),
      Post.countDocuments({ status: 'published' }),
      User.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select('username email profile createdAt')
        .lean(),
      Post.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .populate('author', 'username profile.displayName')
        .populate('category', 'name')
        .select('title author category createdAt status')
        .lean(),
    ])

    return NextResponse.json({
      stats: {
        users: {
          total: totalUsers,
          active: activeUsers,
        },
        posts: {
          total: totalPosts,
          published: publishedPosts,
        },
        comments: {
          total: totalComments,
        },
        categories: {
          total: totalCategories,
        },
      },
      recentUsers,
      recentPosts,
    })
  } catch (error) {
    console.error('Get admin stats error:', error)
    return NextResponse.json(
      { error: '통계 조회 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
