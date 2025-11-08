import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { compare } from 'bcryptjs'
import { connectDB } from '@/lib/db/mongodb'
import User from '@/lib/models/User'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('이메일과 비밀번호를 입력해주세요.')
        }

        try {
          await connectDB()

          const user = await User.findOne({ email: credentials.email })
          console.log('🔍 Login attempt for:', credentials.email)
          console.log('👤 User found:', user ? 'Yes' : 'No')

          if (!user) {
            throw new Error('등록되지 않은 이메일입니다.')
          }

          if (!user.isActive) {
            throw new Error('비활성화된 계정입니다.')
          }

          console.log('🔐 Comparing passwords...')
          const isPasswordValid = await compare(credentials.password, user.password)
          console.log('✅ Password valid:', isPasswordValid)

          if (!isPasswordValid) {
            throw new Error('비밀번호가 일치하지 않습니다.')
          }

          // Update last login
          user.lastLoginAt = new Date()
          await user.save()

          return {
            id: String(user._id),
            email: user.email,
            name: user.profile.displayName || user.username,
            username: user.username,
            role: user.role,
            profile: {
              displayName: user.profile.displayName,
              avatar: user.profile.avatar,
              bio: user.profile.bio,
            },
          }
        } catch (error) {
          console.error('❌ Login error:', error)
          throw error
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: '/auth/signin',
    signOut: '/auth/signout',
    error: '/auth/error',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.username = user.username
        token.role = user.role
        token.profile = user.profile
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.username = token.username as string
        session.user.role = token.role as string
        session.user.profile = token.profile as any
      }
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
}
