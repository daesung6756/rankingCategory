import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api/client'
import type { Category } from '@/types/models/category'

interface CategoriesResponse {
  categories: Category[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

interface CategoryResponse {
  category: Category
}

interface CreateCategoryData {
  name: string
  description?: string
  icon?: string
  scoringCriteria: Array<{
    name: string
    description?: string
    weight: number
    maxScore: number
  }>
}

// Get categories list
export function useCategories(params?: { page?: number; limit?: number; isActive?: boolean }) {
  const queryString = params
    ? `?${new URLSearchParams(params as any).toString()}`
    : ''

  return useQuery({
    queryKey: ['categories', params],
    queryFn: () => api.get<CategoriesResponse>(`/categories${queryString}`),
  })
}

// Get single category by ID
export function useCategory(id: string) {
  return useQuery({
    queryKey: ['categories', id],
    queryFn: () => api.get<CategoryResponse>(`/categories/${id}`),
    enabled: !!id,
  })
}

// Create category
export function useCreateCategory() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateCategoryData) =>
      api.post<CategoryResponse>('/categories', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })
    },
  })
}

// Update category
export function useUpdateCategory(id: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Partial<CreateCategoryData>) =>
      api.patch<CategoryResponse>(`/categories/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })
      queryClient.invalidateQueries({ queryKey: ['categories', id] })
    },
  })
}

// Delete category
export function useDeleteCategory() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => api.delete(`/categories/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })
    },
  })
}
