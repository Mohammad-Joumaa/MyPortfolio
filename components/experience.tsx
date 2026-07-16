import { Reveal } from '@/components/reveal'
import { experiences } from '@/lib/data'

export function Experience() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 px-6 py-14 sm:px-10 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-10 flex items-end justify-between sm:mb-14">
            <div>
              <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-muted-foreground sm:text-[0.7rem]">
                Experience
              </span>
              <h2 className="mt-4 font-display text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[0.95] tracking-tight text-foreground">
                Where I&apos;ve worked
              </h2>
            </div>
          </div>
        </Reveal>

        <div>
          {experiences.map((exp, i) => (
            <Reveal key={exp.company} delay={i * 80}>
              <div className="group relative border-t border-border last:border-b">
                <span className="pointer-events-none absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-accent transition-transform duration-500 group-hover:scale-y-100" />
                <div className="grid grid-cols-1 gap-4 rounded-lg px-2 py-8 transition-colors group-hover:bg-surface/60 sm:px-4 sm:py-12 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-3 lg:pl-6">
                    <div className="font-display text-[1.05rem] font-bold tracking-tight text-foreground">
                      {exp.period}
                    </div>
                    <div className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.15em] text-muted-foreground">
                      {exp.location}
                    </div>
                  </div>

                  <div className="lg:col-span-9">
                    <h3 className="font-display text-[1.5rem] font-bold leading-[1.05] tracking-tight text-foreground sm:text-[1.9rem]">
                      {exp.role}
                    </h3>
                    <div className="mt-2 flex items-center gap-3">
                      <span className="block h-px w-5 bg-accent transition-all duration-500 group-hover:w-10" />
                      <span className="font-display text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                        {exp.company}
                      </span>
                    </div>
                    <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground sm:text-base">
                      {exp.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center rounded-full border border-border px-3 py-1.5 font-display text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-foreground transition-colors group-hover:border-accent/40 sm:text-[0.7rem]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
