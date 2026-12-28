import { readFileSync } from 'node:fs'
import path from 'node:path'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import GetStartedClient from '@/app/get-started/get-started-client'
import { GET } from '@/app/docs/coverflow.tsx/route'

const FULL_SOURCE = 'export function CoverFlow() {}\n// full source'
const PREVIEW = "'use client'\n// preview"

class IntersectionObserverStub {
  observe() {}
  disconnect() {}
}

const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
  const url = String(input)
  return new Response(url === '/docs/coverflow.tsx' ? FULL_SOURCE : '{}')
})

const sourceRequests = () =>
  fetchMock.mock.calls.filter(([url]) => String(url) === '/docs/coverflow.tsx')

describe('docs component source', () => {
  beforeEach(() => {
    vi.stubGlobal('IntersectionObserver', IntersectionObserverStub)
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    fetchMock.mockClear()
  })

  it('serves the registry component as plain text', async () => {
    const res = await GET()
    const expected = readFileSync(
      path.join(process.cwd(), 'registry/coverflow/coverflow.tsx'),
      'utf8',
    )
    expect(res.headers.get('Content-Type')).toContain('text/plain')
    expect(await res.text()).toBe(expected)
  })

  it('renders the preview without fetching the full source', () => {
    render(<GetStartedClient componentPreview={PREVIEW} />)
    expect(screen.getByText(/\/\/ preview/)).toBeInTheDocument()
    expect(sourceRequests()).toHaveLength(0)
  })

  it('loads the full source when expanded', async () => {
    const user = userEvent.setup()
    render(<GetStartedClient componentPreview={PREVIEW} />)
    await user.click(screen.getByRole('button', { name: 'Expand code' }))
    expect(await screen.findByText(/\/\/ full source/)).toBeInTheDocument()
  })

  it('copies the full source once and caches it', async () => {
    const user = userEvent.setup()
    render(<GetStartedClient componentPreview={PREVIEW} />)
    const copy = screen.getByRole('button', { name: 'Copy component source' })
    await user.click(copy)
    await user.click(copy)
    expect(await navigator.clipboard.readText()).toBe(FULL_SOURCE)
    expect(sourceRequests()).toHaveLength(1)
  })
})
