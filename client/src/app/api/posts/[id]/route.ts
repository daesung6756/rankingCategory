import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/authOptions'
import { connectDB } from '@/lib/db/mongodb'
import Post from '@/lib/models/Post'

interface RouteParams {
  params: {
    id: string
  }
}

// GET /api/posts/[id] - 게시물 상세 조회
export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    await connectDB()

    const post = await Post.findById(params.id)
      .populate('author', 'username profile.displayName profile.avatar profile.bio')
      .populate('category', 'name slug scoringCriteria')

    if (!post) {
      return NextResponse.json(
        { error: '게시물을 찾을 수 없습니다.' },
        { status: 404 }
      )
    }

    // Increment view count
    post.viewsCount += 1
    await post.save()

    return NextResponse.json({ post })
  } catch (error) {
    console.error('Get post error:', error)
    return NextResponse.json(
      { error: '게시물 조회 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// PATCH /api/posts/[id] - 게시물 수정
export async function PATCH(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      )
    }

    await connectDB()

    const post = await Post.findById(params.id)

    if (!post) {
      return NextResponse.json(
        { error: '게시물을 찾을 수 없습니다.' },
        { status: 404 }
      )
    }

    // Check permission
    if (post.author.toString() !== session.user.id && session.user.role !== 'admin') {
      return NextResponse.json(
        { error: '수정 권한이 없습니다.' },
        { status: 403 }
      )
    }

    const updates = await req.json()
    const allowedFields = ['title', 'content', 'images', 'scores', 'tags', 'status']

    Object.keys(updates).forEach((key) => {
      if (allowedFields.includes(key)) {
        if (key === 'scores' && updates[key]) {
          (post as any)[key] = new Map(Object.entries(updates[key]))
        } else {
          (post as any)[key] = updates[key]
        }
      }
    })

    await post.save()

    await post.populate('author', 'username profile.displayName profile.avatar')
    await post.populate('category', 'name slug')

    return NextResponse.json({
      message: '게시물이 수정되었습니다.',
      post,
    })
  } catch (error) {
    console.error('Update post error:', error)
    return NextResponse.json(
      { error: '게시물 수정 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// DELETE /api/posts/[id] - 게시물 삭제
export async function DELETE(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      )
    }

    await connectDB()

    const post = await Post.findById(params.id)

    if (!post) {
      return NextResponse.json(
        { error: '게시물을 찾을 수 없습니다.' },
        { status: 404 }
      )
    }

    // Check permission
    if (post.author.toString() !== session.user.id && session.user.role !== 'admin') {
      return NextResponse.json(
        { error: '삭제 권한이 없습니다.' },
        { status: 403 }
      )
    }

    await post.deleteOne()

    return NextResponse.json({
      message: '게시물이 삭제되었습니다.',
    })
  } catch (error) {
    console.error('Delete post error:', error)
    return NextResponse.json(
      { error: '게시물 삭제 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
