import toast, { Toaster, ToastOptions } from 'react-hot-toast'

// Default toast options
const defaultOptions: ToastOptions = {
  duration: 3000,
  position: 'top-right',
  style: {
    borderRadius: '8px',
    padding: '12px 16px',
    fontSize: '14px',
  },
}

// Success toast
export const showSuccess = (message: string, options?: ToastOptions) => {
  toast.success(message, {
    ...defaultOptions,
    ...options,
    style: {
      ...defaultOptions.style,
      background: '#10b981',
      color: '#fff',
      ...options?.style,
    },
  })
}

// Error toast
export const showError = (message: string, options?: ToastOptions) => {
  toast.error(message, {
    ...defaultOptions,
    ...options,
    style: {
      ...defaultOptions.style,
      background: '#ef4444',
      color: '#fff',
      ...options?.style,
    },
  })
}

// Info toast
export const showInfo = (message: string, options?: ToastOptions) => {
  toast(message, {
    ...defaultOptions,
    ...options,
    icon: 'ℹ️',
    style: {
      ...defaultOptions.style,
      background: '#3b82f6',
      color: '#fff',
      ...options?.style,
    },
  })
}

// Warning toast
export const showWarning = (message: string, options?: ToastOptions) => {
  toast(message, {
    ...defaultOptions,
    ...options,
    icon: '⚠️',
    style: {
      ...defaultOptions.style,
      background: '#f59e0b',
      color: '#fff',
      ...options?.style,
    },
  })
}

// Loading toast
export const showLoading = (message: string, options?: ToastOptions) => {
  return toast.loading(message, {
    ...defaultOptions,
    ...options,
  })
}

// Dismiss toast
export const dismissToast = (toastId?: string) => {
  if (toastId) {
    toast.dismiss(toastId)
  } else {
    toast.dismiss()
  }
}

// Promise toast (for async operations)
export const showPromise = <T,>(
  promise: Promise<T>,
  messages: {
    loading: string
    success: string | ((data: T) => string)
    error: string | ((error: any) => string)
  },
  options?: ToastOptions
) => {
  return toast.promise(
    promise,
    messages,
    {
      ...defaultOptions,
      ...options,
    }
  )
}

// Export Toaster component
export { Toaster }
export default toast
