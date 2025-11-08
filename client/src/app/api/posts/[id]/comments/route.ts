import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/authOptions'
import { connectDB } from '@/lib/db/mongodb'
import Comment from '@/lib/models/Comment'
import Post from '@/lib/models/Post'
import { createNotification } from '@/lib/notifications'

interface RouteParams {
  params: {
    id: string
  }
}

// GET /api/posts/[id]/comments - 게시물의 댓글 목록 조회
export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    await connectDB()

    const { searchParams } = new URL(req.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const skip = (page - 1) * limit

    // Get top-level comments (no parent)
    const [comments, total] = await Promise.all([
      Comment.find({ post: params.id, parent: null, isDeleted: false })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('author', 'username profile.displayName profile.avatar'),
      Comment.countDocuments({ post: params.id, parent: null, isDeleted: false }),
    ])

    // Get replies for each comment
    const commentsWithReplies = await Promise.all(
      comments.map(async (comment) => {
        const replies = await Comment.find({
          parent: comment._id,
          isDeleted: false,
        })
          .sort({ createdAt: 1 })
          .populate('author', 'username profile.displayName profile.avatar')

        return {
          ...comment.toObject(),
          replies,
        }
      })
    )

    return NextResponse.json({
      comments: commentsWithReplies,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Get comments error:', error)
    return NextResponse.json(
      { error: '댓글 조회 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// POST /api/posts/[id]/comments - 댓글 작성
export async function POST(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      )
    }

    const { content, parentId } = await req.json()

    if (!content || content.trim().length === 0) {
      return NextResponse.json(
        { error: '댓글 내용을 입력해주세요.' },
        { status: 400 }
      )
    }

    await connectDB()

    // Check if post exists
    const post = await Post.findById(params.id)
    if (!post) {
      return NextResponse.json(
        { error: '게시물을 찾을 수 없습니다.' },
        { status: 404 }
      )
    }

    // If parentId is provided, check if parent comment exists
    if (parentId) {
      const parentComment = await Comment.findById(parentId)
      if (!parentComment) {
        return NextResponse.json(
          { error: '상위 댓글을 찾을 수 없습니다.' },
          { status: 404 }
        )
      }
    }

    const comment = await Comment.create({
      content: content.trim(),
      author: session.user.id,
      post: params.id,
      parent: parentId || null,
    })

    await comment.populate('author', 'username profile.displayName profile.avatar')

    // 알림 생성
    if (parentId) {
      // 답글인 경우 - 상위 댓글 작성자에게 알림
      const parentComment = await Comment.findById(parentId).populate('author')
      if (parentComment && typeof parentComment.author === 'object') {
        await createNotification({
          recipientId: String(parentComment.author._id),
          senderId: session.user.id,
          type: 'reply',
          postId: params.id,
          commentId: String(comment._id),
        })
      }
    } else {
      // 일반 댓글인 경우 - 게시글 작성자에게 알림
      const postWithAuthor = await Post.findById(params.id).populate('author')
      if (postWithAuthor && typeof postWithAuthor.author === 'object') {
        await createNotification({
          recipientId: String(postWithAuthor.author._id),
          senderId: session.user.id,
          type: 'comment',
          postId: params.id,
          commentId: String(comment._id),
        })
      }
    }

    return NextResponse.json({
      message: '댓글이 작성되었습니다.',
      comment,
    })
  } catch (error) {
    console.error('Create comment error:', error)
    return NextResponse.json(
      { error: '댓글 작성 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
