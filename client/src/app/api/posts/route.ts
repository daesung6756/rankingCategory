import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/authOptions'
import { connectDB } from '@/lib/db/mongodb'
import Post from '@/lib/models/Post'
import Category from '@/lib/models/Category'
import User from '@/lib/models/User'

// GET /api/posts - 게시물 목록 조회
export async function GET(req: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(req.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const categoryId = searchParams.get('category')
    const authorId = searchParams.get('author')
    const status = searchParams.get('status') || 'published'
    const sortBy = searchParams.get('sortBy') || 'createdAt'
    const order = searchParams.get('order') === 'asc' ? 1 : -1

    const query: any = { status }
    if (categoryId) query.category = categoryId
    if (authorId) query.author = authorId

    const skip = (page - 1) * limit
    const sort: any = { [sortBy]: order }

    const [posts, total] = await Promise.all([
      Post.find(query)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .populate('author', 'username profile.displayName profile.avatar')
        .populate('category', 'name slug'),
      Post.countDocuments(query),
    ])

    return NextResponse.json({
      posts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Get posts error:', error)
    return NextResponse.json(
      { error: '게시물 목록 조회 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// POST /api/posts - 게시물 생성
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      )
    }

    const { title, content, categoryId, images, scores, tags, status } = await req.json()

    // Validation
    if (!title || !content || !categoryId) {
      return NextResponse.json(
        { error: '제목, 내용, 카테고리를 입력해주세요.' },
        { status: 400 }
      )
    }

    await connectDB()

    // Verify category exists
    const category = await Category.findById(categoryId)
    if (!category) {
      return NextResponse.json(
        { error: '존재하지 않는 카테고리입니다.' },
        { status: 404 }
      )
    }

    const post = await Post.create({
      title,
      content,
      author: session.user.id,
      category: categoryId,
      images: images || [],
      scores: new Map(Object.entries(scores || {})),
      tags: tags || [],
      status: status || 'published',
    })

    // Update category post count
    category.postsCount += 1
    await category.save()

    // Update user post count
    await User.findByIdAndUpdate(session.user.id, {
      $inc: { 'stats.postsCount': 1 },
    })

    // Populate relations
    await post.populate('author', 'username profile.displayName profile.avatar')
    await post.populate('category', 'name slug')

    return NextResponse.json(
      {
        message: '게시물이 생성되었습니다.',
        post,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Create post error:', error)
    return NextResponse.json(
      { error: '게시물 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
