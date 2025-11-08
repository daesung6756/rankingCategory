import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/authOptions'
import { connectDB } from '@/lib/db/mongodb'
import User from '@/lib/models/User'

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      )
    }

    await connectDB()

    const user = await User.findById(session.user.id).select('-password')

    if (!user) {
      return NextResponse.json(
        { error: '사용자를 찾을 수 없습니다.' },
        { status: 404 }
      )
    }

    return NextResponse.json({ user })
  } catch (error) {
    console.error('Get user error:', error)
    return NextResponse.json(
      { error: '사용자 정보 조회 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      )
    }

    const updates = await req.json()
    const allowedUpdates = ['profile.displayName', 'profile.bio', 'profile.avatar']

    await connectDB()

    const user = await User.findById(session.user.id)

    if (!user) {
      return NextResponse.json(
        { error: '사용자를 찾을 수 없습니다.' },
        { status: 404 }
      )
    }

    // Update allowed fields
    if (updates.profile) {
      if (updates.profile.displayName !== undefined) {
        user.profile.displayName = updates.profile.displayName
      }
      if (updates.profile.bio !== undefined) {
        user.profile.bio = updates.profile.bio
      }
      if (updates.profile.avatar !== undefined) {
        user.profile.avatar = updates.profile.avatar
      }
    }

    await user.save()

    return NextResponse.json({
      message: '프로필이 업데이트되었습니다.',
      user: user.toJSON(),
    })
  } catch (error) {
    console.error('Update user error:', error)
    return NextResponse.json(
      { error: '프로필 업데이트 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
