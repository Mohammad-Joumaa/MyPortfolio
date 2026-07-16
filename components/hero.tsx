'use client'

import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { profile } from '@/lib/data'
import { HeroFlowBackground } from '@/components/hero-flow-bg'

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`)
    el.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`)
  }

  const headline = ['Building', 'intelligent', 'software', 'that', 'feels', 'human.']
  const accentWords = new Set(['intelligent', 'human.'])

  return (
    <section
      id="hero"
      className="relative mx-auto w-full max-w-[1700px] px-4 py-3 sm:px-7 sm:py-4"
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        className="group relative h-[90svh] max-h-[920px] min-h-[580px] overflow-hidden rounded-[1.75rem] border border-border bg-surface sm:rounded-[2.5rem]"
      >
        {/* Generative flow background — colored live from the active accent theme */}
        <HeroFlowBackground />
        {/* Wash + accent radial */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_80%_0%,rgb(var(--accent-rgb)/0.18),transparent_55%)]" />
        {/* Floating orbs */}
        <div className="animate-float-slow pointer-events-none absolute -left-16 top-24 h-64 w-64 rounded-full bg-[rgb(var(--accent-rgb)/0.16)] blur-3xl" />
        <div className="animate-float-slower pointer-events-none absolute bottom-16 right-8 h-72 w-72 rounded-full bg-[rgb(var(--accent-rgb)/0.12)] blur-3xl" />
        {/* Pointer spotlight (desktop) */}
        <div className="spotlight pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block" />

        <div className="relative flex h-full flex-col p-7 sm:p-10 md:p-14">
          <div className="flex-1" />

          <div className="max-w-5xl">
            <h1 className="font-display text-[clamp(2.25rem,6.25vw,5rem)] font-bold leading-[0.98] tracking-tight text-foreground text-balance">
              {headline.map((word, i) => (
                <span
                  key={`${word}-${i}`}
                  className="inline-block overflow-hidden pr-[0.25em] align-bottom"
                >
                  <span
                    className="inline-block"
                    style={{
                      animation: `fade-up 0.8s cubic-bezier(0.16,1,0.3,1) both`,
                      animationDelay: `${0.15 + i * 0.09}s`,
                    }}
                  >
                    {accentWords.has(word) ? (
                      <span className="text-gradient-accent">{word}</span>
                    ) : (
                      word
                    )}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          <div className="mt-6 flex flex-col items-stretch gap-4 sm:mt-8 sm:flex-row sm:items-center sm:gap-7">
            <div className="hidden h-px flex-1 bg-foreground/15 sm:block" />
            <p className="max-w-md text-[0.9rem] leading-relaxed text-muted-foreground sm:shrink-0 sm:text-[0.95rem]">
              {profile.intro}
            </p>
          </div>

          <div className="mt-8 flex flex-col items-stretch gap-3 min-[420px]:flex-row min-[420px]:items-center sm:mt-10 sm:gap-5">
            <a
              href="#work"
              className="shimmer-sweep group inline-flex items-center justify-center gap-3 rounded-xl bg-accent px-5 py-3 font-display text-[0.95rem] font-semibold text-accent-foreground shadow-[0_10px_24px_-12px_rgb(var(--accent-rgb)/0.6)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              View Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="group inline-flex h-12 items-center justify-center gap-2 px-2 font-display text-[0.72rem] font-bold uppercase tracking-[0.18em] text-foreground transition-colors hover:text-accent min-[420px]:justify-start"
            >
              Get in touch
              <span className="h-px w-5 bg-current transition-all group-hover:w-9" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}