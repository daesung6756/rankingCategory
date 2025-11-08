import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import Post from '@/lib/models/Post'

// GET /api/ranking - 전체 랭킹 조회
export async function GET(req: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(req.url)
    const categoryId = searchParams.get('category')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')

    const query: any = { status: 'published' }
    if (categoryId) query.category = categoryId

    const skip = (page - 1) * limit

    const [posts, total] = await Promise.all([
      Post.find(query)
        .sort({ calculatedScore: -1, likesCount: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('author', 'username profile.displayName profile.avatar')
        .populate('category', 'name slug'),
      Post.countDocuments(query),
    ])

    // Add ranking numbers
    const rankedPosts = posts.map((post, index) => ({
      ...post.toObject(),
      rank: skip + index + 1,
    }))

    return NextResponse.json({
      posts: rankedPosts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Get ranking error:', error)
    return NextResponse.json(
      { error: '랭킹 조회 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
