import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Spinner } from './Spinner'

describe('Spinner', () => {
  it('renders with role="status"', () => {
    render(<Spinner />)
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('uses "로딩 중" as the default aria-label', () => {
    render(<Spinner />)
    expect(screen.getByRole('status')).toHaveAttribute('aria-label', '로딩 중')
  })

  it('uses the label prop as aria-label when provided', () => {
    render(<Spinner label="결제 처리 중" />)
    expect(screen.getByRole('status', { name: '결제 처리 중' })).toBeInTheDocument()
  })

  it('hides the decorative svg from assistive tech', () => {
    render(<Spinner />)
    const svg = screen.getByRole('status').querySelector('svg')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })

  it('applies the animate-spin class', () => {
    render(<Spinner />)
    const svg = screen.getByRole('status').querySelector('svg')
    expect(svg?.getAttribute('class')).toContain('animate-spin')
  })

  it('applies size classes', () => {
    render(<Spinner size="lg" />)
    const svg = screen.getByRole('status').querySelector('svg')
    expect(svg?.getAttribute('class')).toContain('h-8')
    expect(svg?.getAttribute('class')).toContain('w-8')
  })

  it('applies color classes', () => {
    render(<Spinner color="white" />)
    const svg = screen.getByRole('status').querySelector('svg')
    expect(svg?.getAttribute('class')).toContain('text-white')
  })

  it('merges a custom className onto the wrapper', () => {
    render(<Spinner className="custom-class" />)
    expect(screen.getByRole('status').className).toContain('custom-class')
  })
})
