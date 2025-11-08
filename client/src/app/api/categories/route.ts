import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/authOptions'
import { connectDB } from '@/lib/db/mongodb'
import Category from '@/lib/models/Category'

// GET /api/categories - 카테고리 목록 조회
export async function GET(req: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(req.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const isActive = searchParams.get('isActive')

    const query: any = {}
    if (isActive !== null && isActive !== undefined) {
      query.isActive = isActive === 'true'
    }

    const skip = (page - 1) * limit

    const [categories, total] = await Promise.all([
      Category.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('createdBy', 'username profile.displayName'),
      Category.countDocuments(query),
    ])

    return NextResponse.json({
      categories,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Get categories error:', error)
    return NextResponse.json(
      { error: '카테고리 목록 조회 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// POST /api/categories - 카테고리 생성
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      )
    }

    const { name, description, icon, scoringCriteria } = await req.json()

    // Validation
    if (!name || !scoringCriteria || scoringCriteria.length === 0) {
      return NextResponse.json(
        { error: '카테고리 이름과 평가 기준을 입력해주세요.' },
        { status: 400 }
      )
    }

    // Validate total weight
    const totalWeight = scoringCriteria.reduce((sum: number, c: any) => sum + c.weight, 0)
    if (totalWeight !== 100) {
      return NextResponse.json(
        { error: '평가 기준의 가중치 합은 100이어야 합니다.' },
        { status: 400 }
      )
    }

    await connectDB()

    const category = await Category.create({
      name,
      description,
      icon,
      scoringCriteria,
      createdBy: session.user.id,
    })

    return NextResponse.json(
      {
        message: '카테고리가 생성되었습니다.',
        category,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Create category error:', error)
    
    if ((error as any).code === 11000) {
      return NextResponse.json(
        { error: '이미 존재하는 카테고리 이름입니다.' },
        { status: 409 }
      )
    }

    return NextResponse.json(
      { error: '카테고리 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
