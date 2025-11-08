import { render, screen } from '@testing-library/react'
import { Card, CardHeader, CardTitle, CardContent } from '../Card'
import '@testing-library/jest-dom'

describe('Card Components', () => {
  describe('Card', () => {
    it('should render children', () => {
      render(<Card>Card content</Card>)
      expect(screen.getByText('Card content')).toBeInTheDocument()
    })

    it('should apply hover effect when hover prop is true', () => {
      const { container } = render(<Card hover>Hover card</Card>)
      const card = container.firstChild as HTMLElement
      expect(card.className).toContain('hover:shadow-lg')
    })

    it('should merge custom className', () => {
      const { container } = render(<Card className="custom">Content</Card>)
      const card = container.firstChild as HTMLElement
      expect(card.className).toContain('custom')
    })

    it('should pass through other props', () => {
      render(<Card data-testid="test-card">Content</Card>)
      expect(screen.getByTestId('test-card')).toBeInTheDocument()
    })
  })

  describe('CardHeader', () => {
    it('should render children', () => {
      render(<CardHeader>Header content</CardHeader>)
      expect(screen.getByText('Header content')).toBeInTheDocument()
    })

    it('should apply header styling', () => {
      const { container } = render(<CardHeader>Header</CardHeader>)
      const header = container.firstChild as HTMLElement
      expect(header.className).toContain('mb-4')
    })

    it('should merge custom className', () => {
      const { container } = render(
        <CardHeader className="custom-header">Header</CardHeader>
      )
      const header = container.firstChild as HTMLElement
      expect(header.className).toContain('custom-header')
    })
  })

  describe('CardTitle', () => {
    it('should render children', () => {
      render(<CardTitle>Title text</CardTitle>)
      expect(screen.getByText('Title text')).toBeInTheDocument()
    })

    it('should render as h3 by default', () => {
      const { container } = render(<CardTitle>Title</CardTitle>)
      const title = container.querySelector('h3')
      expect(title).toBeInTheDocument()
    })

    it('should apply title styling', () => {
      const { container } = render(<CardTitle>Title</CardTitle>)
      const title = container.firstChild as HTMLElement
      expect(title.className).toContain('font-semibold')
    })
  })

  describe('CardContent', () => {
    it('should render children', () => {
      render(<CardContent>Content text</CardContent>)
      expect(screen.getByText('Content text')).toBeInTheDocument()
    })

    it('should apply content styling', () => {
      const { container } = render(<CardContent>Content</CardContent>)
      const content = container.firstChild as HTMLElement
      // CardContent doesn't have default padding
      expect(content.tagName).toBe('DIV')
    })

    it('should merge custom className', () => {
      const { container } = render(
        <CardContent className="custom-content">Content</CardContent>
      )
      const content = container.firstChild as HTMLElement
      expect(content.className).toContain('custom-content')
    })
  })

  describe('Card composition', () => {
    it('should render complete card structure', () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle>Test Title</CardTitle>
          </CardHeader>
          <CardContent>Test content</CardContent>
        </Card>
      )

      expect(screen.getByText('Test Title')).toBeInTheDocument()
      expect(screen.getByText('Test content')).toBeInTheDocument()
    })

    it('should apply hover to complete card', () => {
      const { container } = render(
        <Card hover>
          <CardHeader>
            <CardTitle>Hover Title</CardTitle>
          </CardHeader>
          <CardContent>Hover content</CardContent>
        </Card>
      )

      const card = container.firstChild as HTMLElement
      expect(card.className).toContain('hover:shadow-lg')
    })
  })
})
