import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { Wordmark } from 'app/components/wordmark'
import { siteConfig } from 'app/site'

const ink = '#201d19'
const rust = '#b33f1f'
const paper = '#f5f2ed'

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams
  const title = query.get('title')?.trim().slice(0, 110)
  const section = title ? 'Writing' : query.get('section') === 'About' ? 'About' : 'Engineering & product'
  const headline = title || siteConfig.authorName.replace(' ', '\n')
  const font = await readFile(join(process.cwd(), 'app/og/fonts/LibreBodoni-SemiBold.ttf'))
  const size = !title ? 78 : headline.length > 80 ? 56 : headline.length > 52 ? 68 : 84
  const phase = headline.length % 8

  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', padding: '48px 68px', background: paper, color: ink }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '2px solid #bcb1a5', paddingBottom: 24 }}>
        <Wordmark width={110} ink={ink} accent={rust} />
        <span style={{ fontSize: 24, letterSpacing: 4, textTransform: 'uppercase', color: rust }}>{section}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
        <div style={{ display: 'flex', fontFamily: 'Bodoni', fontSize: size, lineHeight: 1.09, letterSpacing: '-0.035em', width: 800, whiteSpace: 'pre-wrap' }}>
          {headline}
        </div>
        <svg width="252" height="306" viewBox="0 0 252 306">
          {Array.from({ length: 24 }, (_, i) => (
            <ellipse key={i} cx="126" cy="153" rx="59" ry="132"
              transform={`rotate(${(i - 12) * (3 + phase / 5) + 20} 126 153)`}
              stroke={rust} strokeWidth="2" fill="none" />
          ))}
        </svg>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px solid #bcb1a5', paddingTop: 26, fontSize: 28 }}>
        <span>{title ? siteConfig.authorName : 'Staff Engineer at Anima'}</span>
        <span style={{ color: rust }}>ruairidh.dev</span>
      </div>
    </div>,
    { width: 1200, height: 630, fonts: [{ name: 'Bodoni', data: font, weight: 600 }] }
  )
}
