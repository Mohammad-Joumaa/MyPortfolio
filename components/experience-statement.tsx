import { profile } from '@/lib/data'

export function ExperienceStatement() {
  const firstName = profile.name.split(' ')[0]

  return (
    <section className="relative mx-auto w-full max-w-[1700px] overflow-hidden px-4 py-24 sm:px-7 sm:py-32">
      <div className="relative mx-auto max-w-4xl text-center">
        {/* Big outline numeral, tinted with the active accent */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none font-display text-[9rem] font-bold leading-none text-transparent sm:text-[14rem] md:text-[18rem]"
          style={{ WebkitTextStroke: '1.5px rgb(var(--accent-rgb) / 0.35)' }}
        >
          3+
        </span>

        <p className="font-display text-2xl font-bold leading-snug tracking-tight text-foreground text-balance sm:text-3xl md:text-4xl">
          To live is to build something worth living for.
        </p>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          I&rsquo;m <span className="font-semibold text-accent">{firstName}</span>, a software
          engineer who believes that the tools we build end up building us.
        </p>

        <p className="mt-10 font-mono text-xs font-semibold uppercase tracking-[0.35em] text-accent sm:text-sm">
          3+ Years of experience
        </p>
      </div>
    </section>
  )
}