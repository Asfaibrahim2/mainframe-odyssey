/**
 * GIF-like looping “AI neural” visual: pure CSS/SVG (no heavy binary assets).
 * Respects reduced-motion via a class toggled from parent when needed.
 */
export function AiNeuralLoop({ className = '' }: { className?: string }) {
  return (
    <div className={`ai-neural-wrap ${className}`.trim()} aria-hidden="true">
      <svg className="ai-neural-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="aiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#f472b6" />
          </linearGradient>
          <filter id="aiGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g className="ai-orbit ai-orbit--a" filter="url(#aiGlow)">
          <ellipse cx="100" cy="100" rx="72" ry="36" fill="none" stroke="url(#aiGrad)" strokeWidth="1.2" opacity="0.85" />
        </g>
        <g className="ai-orbit ai-orbit--b" filter="url(#aiGlow)">
          <ellipse cx="100" cy="100" rx="56" ry="56" fill="none" stroke="url(#aiGrad)" strokeWidth="1" opacity="0.65" />
        </g>
        <g className="ai-orbit ai-orbit--c" filter="url(#aiGlow)">
          <ellipse cx="100" cy="100" rx="36" ry="72" fill="none" stroke="url(#aiGrad)" strokeWidth="1" opacity="0.55" />
        </g>
        <circle className="ai-core" cx="100" cy="100" r="10" fill="url(#aiGrad)" opacity="0.95" />
        <g className="ai-nodes">
          {[0, 60, 120, 180, 240, 300].map((deg, i) => {
            const r = 78
            const x = 100 + r * Math.cos((deg * Math.PI) / 180)
            const y = 100 + r * Math.sin((deg * Math.PI) / 180)
            return <circle key={i} cx={x} cy={y} r="4" fill="#e0f2fe" className={`ai-node ai-node--${i}`} />
          })}
        </g>
        <path
          className="ai-pulse-line"
          d="M24 100h48M128 100h48M100 24v48M100 128v48"
          stroke="url(#aiGrad)"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.35"
        />
      </svg>
      <div className="ai-caption">
        <span className="ai-caption-tag">NEURAL GUIDE</span>
        <span className="ai-caption-sub">story mode · adaptive depth</span>
      </div>
    </div>
  )
}
