const REPO_API_URL = 'https://api.github.com/repos/ashishgogula/coverflow'

/**
 * Fetches the repository star count once at build time, so the static pages
 * pick up a fresh count on every deploy. Returns null when GitHub is
 * unreachable or rate-limited so pages still render without the badge.
 */
export async function getGithubStars(): Promise<number | null> {
  try {
    const res = await fetch(REPO_API_URL)
    if (!res.ok) return null
    const data: { stargazers_count?: unknown } = await res.json()
    return typeof data.stargazers_count === 'number'
      ? data.stargazers_count
      : null
  } catch {
    return null
  }
}
