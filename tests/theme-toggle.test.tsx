import { render, screen } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ThemeToggle } from '@/components/theme-toggle'

describe('ThemeToggle', () => {
  it('renders the placeholder on the server', () => {
    expect(renderToString(<ThemeToggle />)).toContain('cursor-wait')
  })

  it('renders the interactive toggle on the client', () => {
    render(<ThemeToggle />)
    const button = screen.getByRole('button', { name: 'Toggle theme' })
    expect(button).not.toHaveClass('cursor-wait')
  })
})
