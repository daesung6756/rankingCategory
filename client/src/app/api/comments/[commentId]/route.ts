import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/authOptions'
import { connectDB } from '@/lib/db/mongodb'
import Comment from '@/lib/models/Comment'

interface RouteParams {
  params: {
    commentId: string
  }
}

// PATCH /api/comments/[commentId] - 댓글 수정
export async function PATCH(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      )
    }

    const { content } = await req.json()

    if (!content || content.trim().length === 0) {
      return NextResponse.json(
        { error: '댓글 내용을 입력해주세요.' },
        { status: 400 }
      )
    }

    await connectDB()

    const comment = await Comment.findById(params.commentId)

    if (!comment) {
      return NextResponse.json(
        { error: '댓글을 찾을 수 없습니다.' },
        { status: 404 }
      )
    }

    // Check permission
    if (comment.author.toString() !== session.user.id && session.user.role !== 'admin') {
      return NextResponse.json(
        { error: '수정 권한이 없습니다.' },
        { status: 403 }
      )
    }

    comment.content = content.trim()
    await comment.save()

    await comment.populate('author', 'username profile.displayName profile.avatar')

    return NextResponse.json({
      message: '댓글이 수정되었습니다.',
      comment,
    })
  } catch (error) {
    console.error('Update comment error:', error)
    return NextResponse.json(
      { error: '댓글 수정 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// DELETE /api/comments/[commentId] - 댓글 삭제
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

    const comment = await Comment.findById(params.commentId)

    if (!comment) {
      return NextResponse.json(
        { error: '댓글을 찾을 수 없습니다.' },
        { status: 404 }
      )
    }

    // Check permission
    if (comment.author.toString() !== session.user.id && session.user.role !== 'admin') {
      return NextResponse.json(
        { error: '삭제 권한이 없습니다.' },
        { status: 403 }
      )
    }

    // Soft delete
    comment.isDeleted = true
    await comment.save()

    // Or hard delete
    // await comment.deleteOne()

    return NextResponse.json({
      message: '댓글이 삭제되었습니다.',
    })
  } catch (error) {
    console.error('Delete comment error:', error)
    return NextResponse.json(
      { error: '댓글 삭제 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
