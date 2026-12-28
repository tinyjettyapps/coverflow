const REPO_API_URL = 'https://api.github.com/repos/ashishgogula/coverflow'
const REVALIDATE_SECONDS = 3600

/**
 * Fetches the repository star count on the server, cached by the Next.js
 * data cache for an hour. Returns null when GitHub is unreachable or
 * rate-limited so pages still render without the badge.
 */
export async function getGithubStars(): Promise<number | null> {
  try {
    const res = await fetch(REPO_API_URL, {
      next: { revalidate: REVALIDATE_SECONDS },
    })
    if (!res.ok) return null
    const data: { stargazers_count?: unknown } = await res.json()
    return typeof data.stargazers_count === 'number'
      ? data.stargazers_count
      : null
  } catch {
    return null
  }
}
