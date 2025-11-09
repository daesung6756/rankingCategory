import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/db/mongoose'
import User from '@/lib/models/User'
import bcrypt from 'bcryptjs'

// GET - Get users with filters and pagination
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '5')
    const isActive = searchParams.get('isActive')
    const searchField = searchParams.get('searchField')
    const searchValue = searchParams.get('searchValue')

    await connectDB()

    // Build query with AND logic
    const query: any = {}
    
    // Active status filter (드롭다운 선택시만 적용)
    if (isActive) {
      query.isActive = isActive === 'true'
    }
    
    // Search filter (검색어 입력시만 적용)
    if (searchValue && searchField) {
      if (searchField === 'displayName') {
        query['profile.displayName'] = { $regex: searchValue, $options: 'i' }
      } else {
        query[searchField] = { $regex: searchValue, $options: 'i' }
      }
    }

    const [users, total] = await Promise.all([
      User.find(query)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .select('-password')
        .lean(),
      User.countDocuments(query),
    ])

    return NextResponse.json({
      users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Get users error:', error)
    return NextResponse.json(
      { error: '사용자 목록 조회 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// POST - Create new user
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      email,
      username,
      displayName,
      password,
      role = 'user',
      points = 0,
      isActive = true,
      agreedToPrivacyPolicy,
      agreedToTerms,
      agreedToMarketing = false,
    } = body

    // Validation
    if (!email || !username || !displayName || !password) {
      return NextResponse.json(
        { error: '필수 항목을 모두 입력해주세요.' },
        { status: 400 }
      )
    }

    if (!agreedToPrivacyPolicy || !agreedToTerms) {
      return NextResponse.json(
        { error: '필수 약관에 동의해주세요.' },
        { status: 400 }
      )
    }

    await connectDB()

    // Check if user already exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] })
    if (existingUser) {
      return NextResponse.json(
        { error: '이미 존재하는 이메일 또는 사용자명입니다.' },
        { status: 409 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user
    const user = await User.create({
      email,
      username,
      password: hashedPassword,
      profile: {
        displayName,
      },
      role,
      isActive,
      stats: {
        postsCount: 0,
        commentsCount: 0,
        likesReceived: 0,
      },
    })

    // Remove password from response
    const userResponse: any = user.toObject()
    delete userResponse.password

    return NextResponse.json({
      success: true,
      user: userResponse,
    }, { status: 201 })
  } catch (error) {
    console.error('Create user error:', error)
    return NextResponse.json(
      { error: '사용자 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { userId, isActive } = await request.json()

    if (!userId) {
      return NextResponse.json(
        { error: 'userId가 필요합니다.' },
        { status: 400 }
      )
    }

    await connectDB()

    const updateData: any = {}
    if (isActive !== undefined) {
      updateData.isActive = isActive
    }

    const user = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true }
    ).select('-password')

    if (!user) {
      return NextResponse.json(
        { error: '사용자를 찾을 수 없습니다.' },
        { status: 404 }
      )
    }

    return NextResponse.json({ user })
  } catch (error) {
    console.error('Update user error:', error)
    return NextResponse.json(
      { error: '사용자 정보 수정 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
