import { InputHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
  error?: string
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div dev-tools-id="CheckboxWrapper" className="w-full">
        <label className="flex items-start space-x-2 cursor-pointer">
          <input
            dev-tools-id="Checkbox"
            type="checkbox"
            ref={ref}
            className={cn(
              'w-4 h-4 mt-0.5 text-blue-600 border-gray-300 rounded',
              'focus:ring-2 focus:ring-blue-500',
              'transition-all duration-200',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              error && 'border-red-500',
              className
            )}
            {...props}
          />
          {label && (
            <span className="text-sm text-gray-700">
              {label}
              {props.required && <span className="text-red-500 ml-1">*</span>}
            </span>
          )}
        </label>
        {error && (
          <p className="mt-1 ml-6 text-sm text-red-500">{error}</p>
        )}
      </div>
    )
  }
)

Checkbox.displayName = 'Checkbox'

export default Checkbox
