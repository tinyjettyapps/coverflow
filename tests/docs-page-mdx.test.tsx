import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import GetStartedClient from '@/app/get-started/get-started-client'

const MDX = '# Get started'

const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
  const url = String(input)
  return new Response(url === '/docs/get-started.mdx' ? MDX : '{}')
})

const mdxRequests = () =>
  fetchMock.mock.calls.filter(
    ([url]) => String(url) === '/docs/get-started.mdx',
  )

describe('docs page mdx', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    fetchMock.mockClear()
  })

  it('does not fetch the page mdx on mount', () => {
    render(<GetStartedClient componentPreview="" />)
    expect(mdxRequests()).toHaveLength(0)
  })

  it('fetches the page mdx on first copy and caches it', async () => {
    const user = userEvent.setup()
    render(<GetStartedClient componentPreview="" />)
    const copy = screen.getByRole('button', { name: /copy page/i })
    await user.click(copy)
    await user.click(copy)
    expect(await navigator.clipboard.readText()).toBe(MDX)
    expect(mdxRequests()).toHaveLength(1)
  })
})
