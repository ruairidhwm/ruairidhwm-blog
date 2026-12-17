// Shared outlines keep the small masthead and the social cards identical.
export function Wordmark({ width = 64, ink = 'currentColor', accent = '#b94920' }) {
  return (
    <svg aria-hidden="true" width={width} height={width * 0.56} viewBox="0 0 100 56">
      <path fill={ink} d="M1 15H18V24C21 17 25 14 31 14C40 14 40 28 32 28C26 28 25 22 27 18C22 19 18 27 18 34V47H25V50H1V47H7V18H1Z"/>
      <path fill={ink} d="M38 15H56V18H52L59 38L66 15H70L79 38L85 18H80V15H94V18H89L78 51H74L65 28L57 51H53L41 18H38Z"/>
      <circle fill={accent} cx="93" cy="45" r="6"/>
    </svg>
  )
}
