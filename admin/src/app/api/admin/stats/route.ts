import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/db/mongoose'
import User from '@/lib/models/User'
import Post from '@/lib/models/Post'
import Comment from '@/lib/models/Comment'
import Category from '@/lib/models/Category'

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const [
      totalUsers,
      totalPosts,
      totalComments,
      totalCategories,
      activeUsers,
      publishedPosts,
      recentUsers,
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
    })
  } catch (error) {
    console.error('Get admin stats error:', error)
    return NextResponse.json(
      { error: '통계 조회 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
