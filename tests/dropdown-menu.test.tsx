import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

function renderMenu(handlers: {
  onTriggerClick: () => void
  onItemClick: () => void
  onSelect: () => void
}) {
  render(
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" onClick={handlers.onTriggerClick}>
          Open
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem asChild onSelect={handlers.onSelect}>
          <a href="#item" className="custom" onClick={handlers.onItemClick}>
            Item
          </a>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>,
  )
}

describe('DropdownMenu asChild', () => {
  it('merges trigger props into the child and keeps its handler', async () => {
    const user = userEvent.setup()
    const onTriggerClick = vi.fn()
    renderMenu({ onTriggerClick, onItemClick: vi.fn(), onSelect: vi.fn() })
    const trigger = screen.getByRole('button', { name: 'Open' })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await user.click(trigger)
    expect(onTriggerClick).toHaveBeenCalledOnce()
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(trigger).toHaveAttribute('data-state', 'open')
  })

  it('merges item class names and runs both click handlers', async () => {
    const user = userEvent.setup()
    const onItemClick = vi.fn()
    const onSelect = vi.fn()
    renderMenu({ onTriggerClick: vi.fn(), onItemClick, onSelect })
    await user.click(screen.getByRole('button', { name: 'Open' }))
    const item = screen.getByRole('link', { name: 'Item' })
    expect(item).toHaveClass('custom', 'rounded-md')
    await user.click(item)
    expect(onItemClick).toHaveBeenCalledOnce()
    expect(onSelect).toHaveBeenCalledOnce()
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })
})
