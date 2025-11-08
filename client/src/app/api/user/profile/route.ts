import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/authOptions'
import { connectDB } from '@/lib/db/mongodb'
import User from '@/lib/models/User'

export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: '로그인이 필요합니다.' }, { status: 401 })
    }

    const { displayName, bio, avatar } = await request.json()

    // Validation
    if (bio && bio.length > 500) {
      return NextResponse.json(
        { error: '자기소개는 500자를 초과할 수 없습니다.' },
        { status: 400 }
      )
    }

    await connectDB()

    // Update user profile
    const user = await User.findByIdAndUpdate(
      session.user.id,
      {
        $set: {
          'profile.displayName': displayName,
          'profile.bio': bio,
          'profile.avatar': avatar,
        },
      },
      { new: true }
    )

    if (!user) {
      return NextResponse.json({ error: '사용자를 찾을 수 없습니다.' }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        profile: user.profile,
        role: user.role,
      },
    })
  } catch (error) {
    console.error('Profile update error:', error)
    return NextResponse.json(
      { error: '프로필 업데이트 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
