import { BlogPosts } from 'app/components/posts'
import { siteConfig } from 'app/site'

export const metadata = {
  title: 'Writing',
  openGraph: { title: 'Writing', url: '/blog', images: ['/og?title=AI%2C%20product%20and%20engineering'] },
  twitter: { card: 'summary_large_image', images: ['/og?title=AI%2C%20product%20and%20engineering'] },
  description: `All articles by ${siteConfig.authorName} on AI, software engineering and product development.`,
}

export default function Page() {
  return (
    <section>
      <h1 className="page-title">Writing</h1>
      <p className="lede mt-3 mb-8">
        Essays and experiments by {siteConfig.authorName}. <a href="/rss" className="link-accent">Subscribe via RSS</a>
      </p>
      <BlogPosts />
    </section>
  )
}
