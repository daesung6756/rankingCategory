import { showSuccess, showError, showInfo, showWarning } from '../toast'
import toast from 'react-hot-toast'

// Mock react-hot-toast
jest.mock('react-hot-toast', () => ({
  __esModule: true,
  default: jest.fn((message, options) => ({ id: 'toast-1', message })),
  toast: {
    success: jest.fn((message, options) => ({ id: 'toast-1', message })),
    error: jest.fn((message, options) => ({ id: 'toast-1', message })),
    loading: jest.fn((message, options) => ({ id: 'toast-1', message })),
    promise: jest.fn(),
  },
}))

describe('Toast Utils', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('showSuccess', () => {
    it('should call toast.success with message', () => {
      const message = 'Success message'
      showSuccess(message)
      expect(toast.success).toHaveBeenCalled()
    })
  })

  describe('showError', () => {
    it('should call toast.error with message', () => {
      const message = 'Error message'
      showError(message)
      expect(toast.error).toHaveBeenCalled()
    })
  })

  describe('showInfo', () => {
    it('should call toast function', () => {
      const message = 'Info message'
      showInfo(message)
      expect(toast).toHaveBeenCalled()
    })
  })

  describe('showWarning', () => {
    it('should call toast function', () => {
      const message = 'Warning message'
      showWarning(message)
      expect(toast).toHaveBeenCalled()
    })
  })
})
