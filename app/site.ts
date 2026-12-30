/** Canonical site URL for metadata, RSS, and sitemap. */
export function getBaseUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return explicit.replace(/\/$/, '')
  if (process.env.NODE_ENV === 'production') return 'https://www.ruairidh.dev'
  return 'http://localhost:3000'
}

/** Edit these for your site (optional env overrides for name/description). */
export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'Ruairidh Wynne-McCorry',
  description:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION ?? 'Ruairidh Wynne-McCorry, Staff Engineer at Anima. Experiments with coding agents and essays on what’s worth building when a week’s work can take a morning.',
  authorName: process.env.NEXT_PUBLIC_AUTHOR_NAME ?? 'Ruairidh Wynne-McCorry',
  githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL || 'https://github.com/ruairidhwm',
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/ruairidhwynnemchardy/',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'ruairidhwm@gmail.com',
} as const
