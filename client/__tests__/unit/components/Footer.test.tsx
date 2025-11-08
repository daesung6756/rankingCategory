import { render, screen } from '@testing-library/react'
import Footer from '@/components/layout/Footer'

describe('Footer Component', () => {
  it('renders brand name', () => {
    render(<Footer />)
    expect(screen.getByText('Ranking Category')).toBeInTheDocument()
  })

  it('renders description', () => {
    render(<Footer />)
    expect(screen.getByText('커뮤니티 기반 카테고리 랭킹 플랫폼')).toBeInTheDocument()
  })

  it('renders quick links', () => {
    render(<Footer />)
    expect(screen.getByText('바로가기')).toBeInTheDocument()
    expect(screen.getByText('카테고리')).toBeInTheDocument()
    expect(screen.getByText('게시물')).toBeInTheDocument()
    expect(screen.getByText('랭킹')).toBeInTheDocument()
  })

  it('renders support links', () => {
    render(<Footer />)
    expect(screen.getByText('고객지원')).toBeInTheDocument()
    expect(screen.getByText('자주 묻는 질문')).toBeInTheDocument()
    expect(screen.getByText('문의하기')).toBeInTheDocument()
    expect(screen.getByText('이용약관')).toBeInTheDocument()
    expect(screen.getByText('개인정보처리방침')).toBeInTheDocument()
  })

  it('renders social media section', () => {
    render(<Footer />)
    expect(screen.getByText('소셜 미디어')).toBeInTheDocument()
  })

  it('renders copyright with current year', () => {
    render(<Footer />)
    const currentYear = new Date().getFullYear()
    expect(screen.getByText(`© ${currentYear} Ranking Category. All rights reserved.`)).toBeInTheDocument()
  })

  it('has white background', () => {
    const { container } = render(<Footer />)
    const footer = container.querySelector('[dev-tools-id="Footer"]')
    expect(footer).toHaveClass('bg-white')
  })

  it('has dev-tools-id attribute', () => {
    const { container } = render(<Footer />)
    expect(container.querySelector('[dev-tools-id="Footer"]')).toBeInTheDocument()
  })
})
