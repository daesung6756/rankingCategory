import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/authOptions'
import { connectDB } from '@/lib/db/mongodb'
import Category from '@/lib/models/Category'

interface RouteParams {
  params: {
    id: string
  }
}

// GET /api/categories/[id] - 카테고리 상세 조회
export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    await connectDB()

    const category = await Category.findById(params.id)
      .populate('createdBy', 'username profile.displayName')

    if (!category) {
      return NextResponse.json(
        { error: '카테고리를 찾을 수 없습니다.' },
        { status: 404 }
      )
    }

    return NextResponse.json({ category })
  } catch (error) {
    console.error('Get category error:', error)
    return NextResponse.json(
      { error: '카테고리 조회 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// PATCH /api/categories/[id] - 카테고리 수정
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

    const category = await Category.findById(params.id)

    if (!category) {
      return NextResponse.json(
        { error: '카테고리를 찾을 수 없습니다.' },
        { status: 404 }
      )
    }

    // Check permission
    if (category.createdBy.toString() !== session.user.id && session.user.role !== 'admin') {
      return NextResponse.json(
        { error: '수정 권한이 없습니다.' },
        { status: 403 }
      )
    }

    const updates = await req.json()
    const allowedFields = ['name', 'description', 'icon', 'scoringCriteria', 'isActive']

    Object.keys(updates).forEach((key) => {
      if (allowedFields.includes(key)) {
        (category as any)[key] = updates[key]
      }
    })

    await category.save()

    return NextResponse.json({
      message: '카테고리가 수정되었습니다.',
      category,
    })
  } catch (error) {
    console.error('Update category error:', error)
    return NextResponse.json(
      { error: '카테고리 수정 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// DELETE /api/categories/[id] - 카테고리 삭제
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

    const category = await Category.findById(params.id)

    if (!category) {
      return NextResponse.json(
        { error: '카테고리를 찾을 수 없습니다.' },
        { status: 404 }
      )
    }

    // Check permission
    if (category.createdBy.toString() !== session.user.id && session.user.role !== 'admin') {
      return NextResponse.json(
        { error: '삭제 권한이 없습니다.' },
        { status: 403 }
      )
    }

    await category.deleteOne()

    return NextResponse.json({
      message: '카테고리가 삭제되었습니다.',
    })
  } catch (error) {
    console.error('Delete category error:', error)
    return NextResponse.json(
      { error: '카테고리 삭제 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
