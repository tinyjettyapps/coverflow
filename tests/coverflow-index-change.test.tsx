import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { StrictMode } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { CoverFlow } from '@/registry/coverflow/coverflow'
import { items } from './fixtures'

describe('CoverFlow onIndexChange', () => {
  it('does not fire on mount under StrictMode', () => {
    const onIndexChange = vi.fn()
    render(
      <StrictMode>
        <CoverFlow items={items} onIndexChange={onIndexChange} />
      </StrictMode>,
    )
    expect(onIndexChange).not.toHaveBeenCalled()
  })

  it('fires once per keyboard navigation', async () => {
    const onIndexChange = vi.fn()
    render(
      <StrictMode>
        <CoverFlow items={items} onIndexChange={onIndexChange} />
      </StrictMode>,
    )
    await userEvent.click(screen.getByRole('region', { name: 'Cover Flow' }))
    await userEvent.keyboard('{ArrowRight}')
    expect(onIndexChange).toHaveBeenCalledTimes(1)
    expect(onIndexChange).toHaveBeenLastCalledWith(1)
  })
})
