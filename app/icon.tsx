import { ImageResponse } from 'next/og'
import { Wordmark } from './components/wordmark'

export const size = { width: 96, height: 96 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 96, height: 96, background: '#f5f2ed', borderRadius: 20, paddingBottom: 10 }}>
      <Wordmark width={86} ink="#201d19" />
    </div>,
    size
  )
}
