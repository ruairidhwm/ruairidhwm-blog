import Link from 'next/link'
import { ThemeToggle } from './theme-toggle'
import { NavPrimary } from './nav-primary'
import { Wordmark } from './wordmark'
import { siteConfig } from 'app/site'

export function Navbar() {
  return (
    <header className="site-nav">
      <Link href="/" className="wordmark" aria-label={`${siteConfig.authorName} home`}>
        <Wordmark accent="var(--color-accent)" />
      </Link>
      <NavPrimary items={[
        { path: '/blog', name: 'Writing' },
        { path: '/about', name: 'About' },
      ]} />
      <ThemeToggle />
    </header>
  )
}
