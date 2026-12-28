import { render } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CoverFlow } from '@/registry/coverflow/coverflow'
import { items } from './fixtures'

const stubMatchMedia = (matches: boolean) =>
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (query: string) =>
      ({
        matches,
        media: query,
        addEventListener: () => {},
        removeEventListener: () => {},
      }) as unknown as MediaQueryList,
  )

describe('CoverFlow reflection filter', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('omits the SVG filter from server HTML', () => {
    const html = renderToString(<CoverFlow items={items} enableReflection />)
    expect(html).not.toContain('<filter')
  })

  it('adds the SVG filter on desktop clients', () => {
    stubMatchMedia(false)
    const { container } = render(<CoverFlow items={items} enableReflection />)
    expect(container.querySelector('filter')).not.toBeNull()
  })

  it('skips the SVG filter on mobile clients', () => {
    stubMatchMedia(true)
    const { container } = render(<CoverFlow items={items} enableReflection />)
    expect(container.querySelector('filter')).toBeNull()
  })

  it('skips the SVG filter on Safari', () => {
    stubMatchMedia(false)
    vi.spyOn(window.navigator, 'userAgent', 'get').mockReturnValue(
      'Mozilla/5.0 (Macintosh) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15',
    )
    const { container } = render(<CoverFlow items={items} enableReflection />)
    expect(container.querySelector('filter')).toBeNull()
  })
})
