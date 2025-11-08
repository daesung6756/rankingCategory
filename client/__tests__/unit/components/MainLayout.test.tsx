import { render, screen } from '@testing-library/react'
import MainLayout from '@/components/layout/MainLayout'

// Mock child components
jest.mock('@/components/layout/Header', () => {
  return function MockHeader() {
    return <header data-testid="mock-header">Header</header>
  }
})

jest.mock('@/components/layout/Footer', () => {
  return function MockFooter() {
    return <footer data-testid="mock-footer">Footer</footer>
  }
})

describe('MainLayout Component', () => {
  it('renders children content', () => {
    render(
      <MainLayout>
        <div>Test Content</div>
      </MainLayout>
    )
    
    expect(screen.getByText('Test Content')).toBeInTheDocument()
  })

  it('renders Header component', () => {
    render(
      <MainLayout>
        <div>Content</div>
      </MainLayout>
    )
    
    expect(screen.getByTestId('mock-header')).toBeInTheDocument()
  })

  it('renders Footer component', () => {
    render(
      <MainLayout>
        <div>Content</div>
      </MainLayout>
    )
    
    expect(screen.getByTestId('mock-footer')).toBeInTheDocument()
  })

  it('has proper layout structure', () => {
    const { container } = render(
      <MainLayout>
        <div>Content</div>
      </MainLayout>
    )
    
    const layout = container.querySelector('[dev-tools-id="MainLayout"]')
    expect(layout).toBeInTheDocument()
    expect(layout).toHaveClass('flex', 'flex-col', 'min-h-screen')
  })

  it('has dev-tools-id attribute', () => {
    const { container } = render(
      <MainLayout>
        <div>Content</div>
      </MainLayout>
    )
    
    expect(container.querySelector('[dev-tools-id="MainLayout"]')).toBeInTheDocument()
  })
})
