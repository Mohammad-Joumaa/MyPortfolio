import type { CSSProperties } from 'react'

export function HeroFlowBackground() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="animate-mesh absolute inset-0 h-full w-full scale-110 opacity-80 dark:opacity-90"
    >
      <defs>
        <linearGradient id="flow-a" x1="0%" y1="10%" x2="100%" y2="90%">
          <stop offset="0%" style={{ stopColor: 'var(--accent-bright)' } as CSSProperties} />
          <stop offset="45%" style={{ stopColor: 'var(--accent)' } as CSSProperties} />
          <stop offset="100%" style={{ stopColor: 'var(--accent-dark)' } as CSSProperties} />
        </linearGradient>
        <linearGradient id="flow-b" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: 'var(--accent-dark)' } as CSSProperties} />
          <stop offset="100%" style={{ stopColor: 'var(--accent-bright)' } as CSSProperties} />
        </linearGradient>
        <filter id="flow-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="30" />
        </filter>
        <filter id="flow-blur-soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      {/* Soft wide bands of color, each drifting independently */}
      <g filter="url(#flow-blur)">
        <path
          d="M-150 560 C 250 320, 600 680, 950 420 S 1500 260, 1900 360"
          stroke="url(#flow-a)"
          strokeWidth="150"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        >
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0; 40 -18; -30 14; 0 0"
            keyTimes="0; 0.33; 0.66; 1"
            dur="16s"
            repeatCount="indefinite"
            calcMode="spline"
            keySplines="0.42 0 0.58 1; 0.42 0 0.58 1; 0.42 0 0.58 1"
          />
        </path>
        <path
          d="M-200 260 C 250 520, 700 160, 1000 460 S 1650 520, 1950 300"
          stroke="url(#flow-b)"
          strokeWidth="100"
          strokeLinecap="round"
          fill="none"
          opacity="0.4"
        >
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0; -35 20; 25 -16; 0 0"
            keyTimes="0; 0.33; 0.66; 1"
            dur="21s"
            repeatCount="indefinite"
            calcMode="spline"
            keySplines="0.42 0 0.58 1; 0.42 0 0.58 1; 0.42 0 0.58 1"
          />
        </path>
        <path
          d="M-150 700 C 350 470, 650 730, 1050 500 S 1600 420, 1900 520"
          stroke="url(#flow-a)"
          strokeWidth="70"
          strokeLinecap="round"
          fill="none"
          opacity="0.35"
        >
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0; 20 22; -32 -12; 0 0"
            keyTimes="0; 0.33; 0.66; 1"
            dur="18s"
            repeatCount="indefinite"
            calcMode="spline"
            keySplines="0.42 0 0.58 1; 0.42 0 0.58 1; 0.42 0 0.58 1"
          />
        </path>
      </g>

      {/* Bright highlight ribbon with a traveling light streak */}
      <path
        d="M-150 560 C 250 320, 600 680, 950 420 S 1500 260, 1900 360"
        stroke="url(#flow-a)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        opacity="0.35"
        filter="url(#flow-blur-soft)"
      />
      <path
        d="M-150 560 C 250 320, 600 680, 950 420 S 1500 260, 1900 360"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        filter="url(#flow-blur-soft)"
        strokeDasharray="140 1400"
        opacity="0.85"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="0"
          to="-3080"
          dur="7s"
          repeatCount="indefinite"
        />
      </path>
    </svg>
  )
}