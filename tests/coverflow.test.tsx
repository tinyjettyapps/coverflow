import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CoverFlow } from '@/registry/coverflow/coverflow'
import { items } from './fixtures'

describe('CoverFlow', () => {
  it('renders the title of the initial item', () => {
    render(<CoverFlow items={items} initialIndex={1} />)
    expect(screen.getByRole('heading', { name: 'Beta' })).toBeInTheDocument()
  })

  it('renders nothing for an empty list', () => {
    const { container } = render(<CoverFlow items={[]} />)
    expect(container).toBeEmptyDOMElement()
  })
})

describe('CoverFlow reduceMotion', () => {
  it('survives toggling reduceMotion between undefined and a boolean', () => {
    const { rerender } = render(<CoverFlow items={items} />)
    expect(() => {
      rerender(<CoverFlow items={items} reduceMotion />)
      rerender(<CoverFlow items={items} />)
      rerender(<CoverFlow items={items} reduceMotion={false} />)
    }).not.toThrow()
    expect(screen.getByRole('heading', { name: 'Alpha' })).toBeInTheDocument()
  })
})
