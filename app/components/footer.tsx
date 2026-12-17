import { siteConfig } from 'app/site'
import { NewsletterSubscribe } from './newsletter-subscribe'

export default function Footer() {
  return (
    <footer className="site-footer">
      <NewsletterSubscribe />
      <nav aria-label="Contact and subscriptions">
        <a href={`mailto:${siteConfig.email}`}>Email</a>
        <a href={siteConfig.linkedinUrl}>LinkedIn ↗</a>
        <a href={siteConfig.githubUrl}>GitHub ↗</a>
        <a href="/rss">RSS</a>
      </nav>
      <p>© {new Date().getFullYear()} {siteConfig.authorName}</p>
    </footer>
  )
}
