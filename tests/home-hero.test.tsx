import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import HomeClient from '@/app/home-client'

const heroMarkup = () => {
  const html = renderToString(<HomeClient />)
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const section = doc.querySelector('main section')
  if (!section) throw new Error('hero section not rendered')
  return section
}

describe('home hero server render', () => {
  it('renders the heading visible before hydration', () => {
    const heading = heroMarkup().querySelector('h1')
    expect(heading?.textContent).toContain('Cover Flow for React')
    expect(heading?.getAttribute('style') ?? '').not.toMatch(/opacity:\s*0/)
  })

  it('does not hide or blur any hero element', () => {
    heroMarkup()
      .querySelectorAll('[style]')
      .forEach((el) => {
        const style = el.getAttribute('style') ?? ''
        expect(style).not.toMatch(/opacity:\s*0(?![.\d])/)
        expect(style).not.toContain('blur(')
      })
  })
})
