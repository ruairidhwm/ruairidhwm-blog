import Link from 'next/link'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <section>
      <h1 className="page-title mb-4">Page not found</h1>
      <p className="lede">
        You can <Link href="/blog" className="link-accent">browse all my writing</Link> or
        {' '}<Link href="/" className="link-accent">go back to the homepage</Link>.
      </p>
    </section>
  )
}
