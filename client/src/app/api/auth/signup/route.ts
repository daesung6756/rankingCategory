import { NextRequest, NextResponse } from 'next/server'
import { hash } from 'bcryptjs'
import { connectDB } from '@/lib/db/mongodb'
import User from '@/lib/models/User'

export async function POST(req: NextRequest) {
  try {
    const { username, email, password, displayName } = await req.json()

    // Validation
    if (!username || !email || !password) {
      return NextResponse.json(
        { error: '모든 필드를 입력해주세요.' },
        { status: 400 }
      )
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: '비밀번호는 최소 8자 이상이어야 합니다.' },
        { status: 400 }
      )
    }

    await connectDB()

    // Check existing user
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    })

    if (existingUser) {
      if (existingUser.email === email) {
        return NextResponse.json(
          { error: '이미 사용 중인 이메일입니다.' },
          { status: 409 }
        )
      }
      if (existingUser.username === username) {
        return NextResponse.json(
          { error: '이미 사용 중인 사용자명입니다.' },
          { status: 409 }
        )
      }
    }

    // Hash password
    const hashedPassword = await hash(password, 12)

    // Create user
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      profile: {
        displayName: displayName || username,
      },
    })

    return NextResponse.json(
      {
        message: '회원가입이 완료되었습니다.',
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
        },
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Signup error:', error)
    
    if ((error as any).code === 11000) {
      return NextResponse.json(
        { error: '중복된 정보가 있습니다.' },
        { status: 409 }
      )
    }

    return NextResponse.json(
      { error: '회원가입 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
