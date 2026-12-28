import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderNextImage } from '@/components/next-image-renderer'

const baseProps = {
  src: '/anime/giyu.jpeg',
  alt: 'Giyu',
  width: 250,
  height: 250,
  className: 'cover',
  draggable: false,
  sizes: '250px',
}

describe('renderNextImage', () => {
  it('serves the image through the Next.js optimizer', () => {
    render(renderNextImage({ ...baseProps, loading: 'lazy' }))
    const img = screen.getByRole('img', { name: 'Giyu' })
    expect(img.getAttribute('src')).toContain(
      '/_next/image?url=%2Fanime%2Fgiyu.jpeg',
    )
    expect(img).toHaveAttribute('loading', 'lazy')
    expect(img).toHaveAttribute('fetchpriority', 'auto')
  })

  it('maps priority to a high fetch priority without the deprecated prop', () => {
    render(renderNextImage({ ...baseProps, priority: true, loading: 'eager' }))
    const img = screen.getByRole('img', { name: 'Giyu' })
    expect(img).toHaveAttribute('fetchpriority', 'high')
    expect(img).toHaveAttribute('loading', 'eager')
  })
})
