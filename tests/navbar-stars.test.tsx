import { renderToString } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Navbar } from '@/components/navbar'
import { getGithubStars } from '@/lib/github-stars'

const fetchMock = vi.fn<typeof fetch>()
const realFetch = globalThis.fetch

describe('navbar github stars', () => {
  afterEach(() => {
    fetchMock.mockReset()
    globalThis.fetch = realFetch
  })

  it('server-renders the star count passed as a prop', () => {
    vi.stubGlobal('fetch', fetchMock)
    const html = renderToString(<Navbar stars={1234} />)
    expect(html).toContain('1,234')
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('omits the count when stars are unavailable', () => {
    const html = renderToString(<Navbar stars={null} />)
    expect(html).not.toMatch(/\d,\d{3}/)
  })

  it('fetches stars with hourly revalidation', async () => {
    fetchMock.mockResolvedValue(Response.json({ stargazers_count: 42 }))
    vi.stubGlobal('fetch', fetchMock)
    await expect(getGithubStars()).resolves.toBe(42)
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.github.com/repos/ashishgogula/coverflow',
      { next: { revalidate: 3600 } },
    )
  })

  it('returns null when GitHub responds with an error', async () => {
    fetchMock.mockResolvedValue(new Response('rate limited', { status: 403 }))
    vi.stubGlobal('fetch', fetchMock)
    await expect(getGithubStars()).resolves.toBeNull()
  })

  it('returns null when the request fails', async () => {
    fetchMock.mockRejectedValue(new TypeError('network down'))
    vi.stubGlobal('fetch', fetchMock)
    await expect(getGithubStars()).resolves.toBeNull()
  })
})
