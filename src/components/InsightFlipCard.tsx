import { useState } from 'react'
import { clsx } from 'clsx'

type Props = {
  accent: string
  title?: string
  text: string
}

/**
 * 3D flip on click — distinct micro-interaction + accessibility state.
 */
export function InsightFlipCard({ accent, title = 'Insight', text }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <div className="insight-flip-wrap">
      <button
        type="button"
        className={clsx('insight-flip', open && 'insight-flip--open')}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        style={{ ['--insight-accent' as string]: accent }}
      >
        <span className="insight-flip-inner">
          <span className="insight-face insight-face--front">
            <span className="insight-sparkle" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
            </span>
            <span className="insight-front-title">{title}</span>
            <span className="insight-tap-hint">{open ? 'Tap to hide' : 'Tap to reveal'}</span>
          </span>
          <span className="insight-face insight-face--back">
            <span className="insight-back-text">{text}</span>
          </span>
        </span>
      </button>
    </div>
  )
}
