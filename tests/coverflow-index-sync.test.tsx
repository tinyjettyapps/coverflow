import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { CoverFlow } from '@/registry/coverflow/coverflow'
import { items } from './fixtures'

describe('CoverFlow index sync', () => {
  const region = () => screen.getByRole('region', { name: 'Cover Flow' })

  it('keeps the active item when items are appended', async () => {
    const onIndexChange = vi.fn()
    const { rerender } = render(
      <CoverFlow items={items.slice(0, 2)} onIndexChange={onIndexChange} />,
    )
    await userEvent.click(region())
    await userEvent.keyboard('{ArrowRight}')
    expect(onIndexChange).toHaveBeenLastCalledWith(1)

    rerender(<CoverFlow items={items} onIndexChange={onIndexChange} />)
    expect(onIndexChange).toHaveBeenCalledTimes(1)
  })

  it('clamps the active item when items shrink', () => {
    const onIndexChange = vi.fn()
    const { rerender } = render(
      <CoverFlow
        items={items}
        initialIndex={2}
        onIndexChange={onIndexChange}
      />,
    )
    rerender(
      <CoverFlow
        items={items.slice(0, 2)}
        initialIndex={2}
        onIndexChange={onIndexChange}
      />,
    )
    expect(onIndexChange).toHaveBeenLastCalledWith(1)
  })

  it('jumps to a new initialIndex', () => {
    const onIndexChange = vi.fn()
    const { rerender } = render(
      <CoverFlow
        items={items}
        initialIndex={0}
        onIndexChange={onIndexChange}
      />,
    )
    rerender(
      <CoverFlow
        items={items}
        initialIndex={2}
        onIndexChange={onIndexChange}
      />,
    )
    expect(onIndexChange).toHaveBeenLastCalledWith(2)
  })
})
