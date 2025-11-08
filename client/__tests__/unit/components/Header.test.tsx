import { render, screen, fireEvent } from '@testing-library/react'
import Header from '@/components/layout/Header'

// Mock Next.js navigation
jest.mock('next/navigation', () => ({
  usePathname: () => '/',
}))

describe('Header Component', () => {
  it('renders logo and navigation', () => {
    render(<Header />)
    
    expect(screen.getByText('Ranking Category')).toBeInTheDocument()
    expect(screen.getByText('홈')).toBeInTheDocument()
    expect(screen.getByText('카테고리')).toBeInTheDocument()
    expect(screen.getByText('게시물')).toBeInTheDocument()
    expect(screen.getByText('랭킹')).toBeInTheDocument()
  })

  it('renders auth buttons', () => {
    render(<Header />)
    
    const loginButtons = screen.getAllByText('로그인')
    const signupButtons = screen.getAllByText('회원가입')
    
    expect(loginButtons.length).toBeGreaterThan(0)
    expect(signupButtons.length).toBeGreaterThan(0)
  })

  it('toggles mobile menu', () => {
    render(<Header />)
    
    const menuButton = screen.getByLabelText('Toggle menu')
    
    // Mobile menu should not be visible initially
    const mobileLinks = screen.queryAllByText('홈')
    expect(mobileLinks.length).toBeGreaterThanOrEqual(1) // Desktop + possibly mobile
    
    // Toggle menu
    fireEvent.click(menuButton)
    
    // Menu should be visible
    const visibleLinks = screen.getAllByText('홈')
    expect(visibleLinks.length).toBeGreaterThanOrEqual(2) // Desktop + mobile
  })

  it('has white background', () => {
    const { container } = render(<Header />)
    const header = container.querySelector('[dev-tools-id="Header"]')
    expect(header).toHaveClass('bg-white')
  })

  it('has dev-tools-id attribute', () => {
    const { container } = render(<Header />)
    expect(container.querySelector('[dev-tools-id="Header"]')).toBeInTheDocument()
  })
})
