import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { education, focusAreas, languages, skillGroups } from '@/lib/data'

function SectionLabel({ children }: { children: string }) {
  return (
    <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-muted-foreground sm:text-[0.7rem]">
      {children}
    </span>
  )
}

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 px-6 py-14 sm:px-10 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel>About</SectionLabel>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] font-bold leading-[1.05] tracking-tight text-foreground text-balance">
                A Computer &amp; Communications Engineer with a passion for AI, computer vision and
                full-stack development.
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground sm:text-base">
                I enjoy designing and building intelligent, user-centered applications that solve
                real-world problems. My focus is on developing scalable software, writing clean and
                maintainable code, and continuously learning emerging technologies.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-10 flex flex-wrap gap-2">
                {focusAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center rounded-full border border-border px-3 py-1.5 font-display text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={280}>
              <div className="group relative mt-10 overflow-hidden rounded-2xl border border-border">
                <div className="relative aspect-[16/9]">
                  <Image
                    src="/images/about-workspace.png"
                    alt="Developer workspace with code on screen"
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-foreground/90">
                      Always building
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={120}>
              <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
                <SectionLabel>Toolbox</SectionLabel>
                <div className="mt-6 space-y-6">
                  {skillGroups.map((group) => (
                    <div key={group.label}>
                      <h3 className="font-display text-sm font-semibold text-foreground">
                        {group.label}
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="text-[0.85rem] text-muted-foreground"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-border pt-12 md:grid-cols-2">
          <Reveal>
            <SectionLabel>Education</SectionLabel>
            <div className="mt-6 space-y-6">
              {education.map((ed) => (
                <div key={ed.degree}>
                  <div className="font-mono text-xs text-accent">{ed.period}</div>
                  <h3 className="mt-1 font-display text-lg font-semibold tracking-tight text-foreground">
                    {ed.degree}
                  </h3>
                  <p className="text-[0.9rem] text-muted-foreground">{ed.school}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <SectionLabel>Languages</SectionLabel>
            <div className="mt-6 space-y-4">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between border-b border-border pb-4 last:border-0"
                >
                  <span className="font-display text-lg font-semibold tracking-tight text-foreground">
                    {lang.name}
                  </span>
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-muted-foreground">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
