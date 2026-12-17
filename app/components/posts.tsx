import Link from 'next/link'
import { formatDate, getBlogPostsSorted, getReadingTimeMarkdown } from 'app/blog/utils'

export function BlogPosts({ limit }: { limit?: number }) {
  const posts = getBlogPostsSorted().slice(0, limit)
  return (
    <ol className={limit ? 'writing' : 'writing archive'}>
      {posts.map(({ slug, metadata, content }) => (
        <li key={slug}>
          <Link href={`/blog/${slug}`}>
            <div className="post-info">
              <time dateTime={metadata.publishedAt}>{formatDate(metadata.publishedAt)}</time>
              <span aria-hidden="true">·</span>
              {getReadingTimeMarkdown(content)} min read
            </div>
            <h2>{metadata.title}</h2>
            {limit && <p>{metadata.summary}</p>}
          </Link>
        </li>
      ))}
    </ol>
  )
}
