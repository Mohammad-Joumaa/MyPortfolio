import type { SVGProps } from 'react'

export function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.043-1.61-4.043-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.5 11.5 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

export function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  )
}

export function WhatsappIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 0C5.463 0 .116 5.334.114 11.892c0 2.096.548 4.142 1.588 5.945L.056 24l6.304-1.652a11.87 11.87 0 0 0 5.677 1.447h.005c6.577 0 11.923-5.335 11.926-11.893.001-3.176-1.235-6.16-3.481-8.407A11.822 11.822 0 0 0 12.04 0zm6.988 17.006c-.297.833-1.469 1.526-2.408 1.72-.641.133-1.478.238-4.297-.925-3.607-1.494-5.929-5.155-6.109-5.393-.178-.239-1.464-1.949-1.464-3.717 0-1.769.928-2.638 1.257-3.002.297-.328.664-.41.885-.41.221 0 .443.002.636.011.204.01.478-.077.747.57.297.694.958 2.398 1.041 2.573.083.176.14.383.028.615-.111.232-.166.377-.331.58-.166.202-.35.451-.499.606-.166.174-.34.362-.146.71.194.348.859 1.418 1.844 2.297 1.267 1.129 2.334 1.478 2.681 1.646.347.169.55.146.751-.086.202-.232.865-1.007 1.096-1.352.231-.348.462-.29.777-.174.315.116 2.007.947 2.351 1.118.343.174.573.26.658.4.083.14.083.826-.214 1.659z" />
    </svg>
  )
}

/* ---------- Tech stack icons ---------- */

export function PythonIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 3c-2.2 0-4 .8-4 2.5v2h5.5M12 3c1.6 0 3 .5 3.6 1.4M8 7.5H5.5C4 7.5 3 8.5 3 10v2c0 1.5 1 2.5 2.5 2.5H7M12 21c2.2 0 4-.8 4-2.5v-2h-5.5M12 21c-1.6 0-3-.5-3.6-1.4M16 16.5h2.5c1.5 0 2.5-1 2.5-2.5v-2c0-1.5-1-2.5-2.5-2.5H17"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="6" r="0.6" fill="currentColor" />
      <circle cx="15" cy="18" r="0.6" fill="currentColor" />
    </svg>
  )
}

export function TypeScriptIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.4" />
      <text
        x="12"
        y="16.5"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="700"
        fill="currentColor"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        TS
      </text>
    </svg>
  )
}

export function ReactIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.2" transform="rotate(120 12 12)" />
    </svg>
  )
}

export function NodeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 2 20.66 7v10L12 22 3.34 17V7z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M9 15c0 1 .8 1.6 2 1.6 1.3 0 2-.5 2-1.4 0-.9-.6-1.2-2-1.5-1.4-.3-2.4-.7-2.4-2 0-1.1 1-1.9 2.3-1.9 1.1 0 2 .5 2.3 1.4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function FastApiIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M13.5 5.5 8 13h4l-1.5 5.5L16 11h-4z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Yolov8Icon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 8V5a1 1 0 0 1 1-1h3M20 8V5a1 1 0 0 0-1-1h-3M4 16v3a1 1 0 0 0 1 1h3M20 16v3a1 1 0 0 1-1 1h-3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

export function OpenAiIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <g stroke="currentColor" strokeWidth="1.3">
        <circle cx="12" cy="6.5" r="2.3" />
        <circle cx="17" cy="9.5" r="2.3" />
        <circle cx="17" cy="14.5" r="2.3" />
        <circle cx="12" cy="17.5" r="2.3" />
        <circle cx="7" cy="14.5" r="2.3" />
        <circle cx="7" cy="9.5" r="2.3" />
      </g>
    </svg>
  )
}

export function PostgreSqlIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7 20c-1 0-1.5-1-1-2l1-2c-2-1-3-3-3-5.5C4 6.5 7.5 3 12 3s8 3.5 8 7.5c0 2-.8 3.6-2 4.7V19a1 1 0 0 1-1 1h-2v-3"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9.5" cy="9.5" r="0.7" fill="currentColor" />
      <path d="M9 13c1 .6 2 .6 3 0" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  )
}

export function MongoDbIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 2c3 3 5 6.5 5 10.5A5 5 0 0 1 12 18a5 5 0 0 1-5-5.5C7 8.5 9 5 12 2z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M12 8v13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

export function TailwindIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6.5 11.8c.8-3.2 2.7-4.8 5.5-4.8 3.7 0 4.2 2.8 6 3.2-.8 3.2-2.7 4.8-5.5 4.8-3.7 0-4.2-2.8-6-3.2z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M1 16.8c.8-3.2 2.7-4.8 5.5-4.8 3.7 0 4.2 2.8 6 3.2-.8 3.2-2.7 4.8-5.5 4.8-3.7 0-4.2-2.8-6-3.2z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function JavaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 10h9v4a4.5 4.5 0 0 1-4.5 4.5H10A4.5 4.5 0 0 1 5.5 14z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M15 11h1.5a2 2 0 0 1 0 4H15" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M9 3c-1 1-1 2 0 3M12 3c-1 1-1 2 0 3"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M6 20h9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

export function LinuxIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M8.5 10c-2 3-2.5 7-1.5 9.5.7 1.7 3 2 5 2s4.3-.3 5-2c1-2.5.5-6.5-1.5-9.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="10.3" cy="7.5" r="0.5" fill="currentColor" />
      <circle cx="13.7" cy="7.5" r="0.5" fill="currentColor" />
      <path d="M9.5 15.5c1 1 4 1 5 0" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  )
}

export function CppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
      <text
        x="12"
        y="15.5"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        fill="currentColor"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        C++
      </text>
    </svg>
  )
}

export function JavaScriptIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.4" />
      <text
        x="12"
        y="16.5"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="700"
        fill="currentColor"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        JS
      </text>
    </svg>
  )
}

export function Html5Icon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5 3h14l-1.3 15.2L12 21l-5.7-2.8L5 3z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M8 7h8l-.3 3.5H9.5l.2 2h5.8l-.5 5-3 1-3-1-.2-2" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  )
}

export function Css3Icon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5 3h14l-1.3 15.2L12 21l-5.7-2.8L5 3z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M16 7H8l.3 3.5h7l-.4 4.3-3 1-3-1-.15-1.6" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  )
}

export function BootstrapIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="4" y="3" width="16" height="18" rx="3" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M9 7h4a2.5 2.5 0 0 1 0 5H9zM9 12h4.5a2.5 2.5 0 0 1 0 5H9z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SupabaseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M13 2 5 14h6l-1 8 9-13h-6z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  )
}

export function MySqlIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <ellipse cx="12" cy="6" rx="7" ry="2.5" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  )
}

export function SqlServerIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <ellipse cx="12" cy="6" rx="7" ry="2.5" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <text
        x="12"
        y="14.3"
        textAnchor="middle"
        fontSize="4.2"
        fontWeight="700"
        fill="currentColor"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        SQL
      </text>
    </svg>
  )
}

export function GitIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="6" cy="6" r="2" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="6" cy="18" r="2" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="17" cy="12" r="2" stroke="currentColor" strokeWidth="1.3" />
      <path d="M6 8v8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M6 8c0 4 5 4 9 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

export function JsonIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M8 4c-2 0-3 1-3 3v3c0 1-.5 2-2 2 1.5 0 2 1 2 2v3c0 2 1 3 3 3M16 4c2 0 3 1 3 3v3c0 1 .5 2 2 2-1.5 0-2 1-2 2v3c0 2-1 3-3 3"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function RestApiIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M8 6 3 12l5 6M16 6l5 6-5 6M13.5 4l-3 16"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function XamppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.3" />
      <path d="M8 8l8 8M16 8l-8 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}