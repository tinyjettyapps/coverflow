import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CoverFlow } from '@/registry/coverflow/coverflow'
import { items } from './fixtures'

describe('CoverFlow default image renderer', () => {
  it('prioritises the active image and defers the rest', () => {
    render(<CoverFlow items={items} initialIndex={1} />)
    const active = screen.getByRole('img', { name: 'Beta' })
    const inactive = screen.getByRole('img', { name: 'Alpha' })

    expect(active).toHaveAttribute('fetchpriority', 'high')
    expect(active).toHaveAttribute('loading', 'eager')
    expect(inactive).toHaveAttribute('fetchpriority', 'auto')
    expect(inactive).toHaveAttribute('loading', 'lazy')
    expect(inactive).toHaveAttribute('decoding', 'async')
  })
})
