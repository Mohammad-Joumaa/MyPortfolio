'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { projects, type Project } from '@/lib/data'
import { cn } from '@/lib/utils'

function TiltCard({
  project,
  featured,
}: {
  project: Project
  featured?: boolean
}) {
  function onMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    el.style.setProperty('--rx', `${px * 6}deg`)
    el.style.setProperty('--ry', `${-py * 6}deg`)
  }
  function onLeave(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = e.currentTarget
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cn(
        'tilt group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300 hover:border-accent/50',
        featured && 'md:col-span-2 md:flex-row',
      )}
    >
      <div
        className={cn(
          'relative overflow-hidden',
          featured ? 'aspect-[16/10] md:aspect-auto md:w-1/2' : 'aspect-[16/10]',
        )}
      >
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes={featured ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 50vw'}
          className="object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent" />
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(80%_80%_at_50%_100%,rgb(var(--accent-rgb)/0.25),transparent)]" />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-[1.35rem] font-bold tracking-tight text-foreground sm:text-[1.6rem]">
            {project.title}
          </h3>
          <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        </div>
        <p className="mt-4 flex-1 text-[0.9rem] leading-relaxed text-muted-foreground sm:text-[0.95rem]">
          {project.blurb}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-full border border-border px-2.5 py-1 font-mono text-[0.65rem] tracking-tight text-muted-foreground transition-colors group-hover:border-accent/40"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  )
}

export function Work() {
  return (
    <section id="work" className="relative scroll-mt-24 px-6 py-14 sm:px-10 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-muted-foreground sm:text-[0.7rem]">
            Selected Work
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[0.95] tracking-tight text-foreground">
            Projects I&apos;ve built
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal
              key={project.title}
              delay={i * 70}
              className={cn(project.featured && 'md:col-span-2')}
            >
              <TiltCard project={project} featured={project.featured} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
