import { render, screen } from '@testing-library/react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card'

describe('Card Component', () => {
  it('renders card with children', () => {
    render(<Card>Card content</Card>)
    expect(screen.getByText('Card content')).toBeInTheDocument()
  })

  it('applies hover effect when hover prop is true', () => {
    render(<Card hover>Hover card</Card>)
    const card = screen.getByText('Hover card')
    expect(card).toHaveClass('hover:shadow-lg')
  })

  it('has white background', () => {
    render(<Card>Test</Card>)
    const card = screen.getByText('Test')
    expect(card).toHaveClass('bg-white')
  })

  it('renders complete card structure', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card Description</CardDescription>
        </CardHeader>
        <CardContent>Content here</CardContent>
        <CardFooter>Footer content</CardFooter>
      </Card>
    )

    expect(screen.getByText('Card Title')).toBeInTheDocument()
    expect(screen.getByText('Card Description')).toBeInTheDocument()
    expect(screen.getByText('Content here')).toBeInTheDocument()
    expect(screen.getByText('Footer content')).toBeInTheDocument()
  })

  it('has dev-tools-id attributes', () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>Title</CardTitle>
        </CardHeader>
      </Card>
    )

    expect(container.querySelector('[dev-tools-id="Card"]')).toBeInTheDocument()
    expect(container.querySelector('[dev-tools-id="CardHeader"]')).toBeInTheDocument()
    expect(container.querySelector('[dev-tools-id="CardTitle"]')).toBeInTheDocument()
  })
})
