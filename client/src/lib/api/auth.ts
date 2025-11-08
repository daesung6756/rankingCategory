import { useMutation } from '@tanstack/react-query'
import { signIn, signOut } from 'next-auth/react'
import { api } from '@/lib/api/client'

interface SignUpData {
  username: string
  email: string
  password: string
  displayName?: string
}

interface SignInData {
  email: string
  password: string
}

interface SignUpResponse {
  message: string
  user: {
    id: string
    username: string
    email: string
  }
}

// Sign up
export function useSignUp() {
  return useMutation({
    mutationFn: (data: SignUpData) =>
      api.post<SignUpResponse>('/auth/signup', data),
  })
}

// Sign in
export function useSignIn() {
  return useMutation({
    mutationFn: async (data: SignInData) => {
      const result = await signIn('credentials', {
        email: data.email,
        password: data.password,
        redirect: false,
      })

      if (result?.error) {
        throw new Error(result.error)
      }

      return result
    },
  })
}

// Sign out
export function useSignOut() {
  return useMutation({
    mutationFn: () => signOut({ redirect: false }),
  })
}

// Get current user
export function useCurrentUser() {
  return useMutation({
    mutationFn: () => api.get('/user'),
  })
}

// Update user profile
export function useUpdateProfile() {
  return useMutation({
    mutationFn: (data: { profile?: { displayName?: string; bio?: string; avatar?: string } }) =>
      api.patch('/user', data),
  })
}
