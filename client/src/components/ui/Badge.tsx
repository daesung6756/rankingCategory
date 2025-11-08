import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'rank'
  rank?: number
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', rank, children, ...props }, ref) => {
    // 순위 배지 색상
    const getRankColor = (rank: number) => {
      if (rank === 1) return 'bg-yellow-100 text-yellow-800 border-yellow-300' // 금색
      if (rank === 2) return 'bg-gray-100 text-gray-700 border-gray-300' // 은색
      if (rank === 3) return 'bg-orange-100 text-orange-700 border-orange-300' // 동색
      return 'bg-gray-50 text-gray-600 border-gray-200'
    }

    return (
      <span
        dev-tools-id="Badge"
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium',
          'bg-white border transition-colors',
          
          // Variants
          variant === 'default' && 'bg-gray-100 text-gray-700 border-gray-300',
          variant === 'primary' && 'bg-primary-100 text-primary-700 border-primary-300',
          variant === 'success' && 'bg-green-100 text-green-700 border-green-300',
          variant === 'warning' && 'bg-yellow-100 text-yellow-700 border-yellow-300',
          variant === 'danger' && 'bg-red-100 text-red-700 border-red-300',
          variant === 'rank' && rank && getRankColor(rank),
          
          className
        )}
        {...props}
      >
        {variant === 'rank' && rank && (
          <span className="font-bold mr-1">#{rank}</span>
        )}
        {children}
      </span>
    )
  }
)

Badge.displayName = 'Badge'

export default Badge
