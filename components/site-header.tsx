'use client'

import { useEffect, useRef, useState } from 'react'
import { useTheme } from 'next-themes'
import { Menu, Moon, Palette, Sun, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { profile } from '@/lib/data'
import { ACCENTS, useAccent } from '@/components/accent-provider'

const links = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <button
      type="button"
      aria-label="Toggle light and dark theme"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:text-foreground"
    >
      {mounted && resolvedTheme === 'dark' ? (
        <Sun className="h-[18px] w-[18px]" />
      ) : (
        <Moon className="h-[18px] w-[18px]" />
      )}
    </button>
  )
}

function AccentPicker() {
  const { accent, setAccent } = useAccent()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label="Change accent color"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:text-foreground"
      >
        <Palette className="h-[18px] w-[18px]" />
      </button>

      <div
        className={cn(
          'absolute right-0 top-12 origin-top-right rounded-2xl border border-border bg-background/90 p-3 shadow-lg backdrop-blur-xl transition-all duration-200',
          open
            ? 'pointer-events-auto scale-100 opacity-100'
            : 'pointer-events-none scale-95 opacity-0',
        )}
      >
        <span className="mb-2 block px-1 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
          Accent
        </span>
        <div className="flex items-center gap-2">
          {ACCENTS.map((a) => (
            <button
              key={a.id}
              type="button"
              aria-label={a.label}
              aria-pressed={accent === a.id}
              onClick={() => setAccent(a.id)}
              className={cn(
                'h-7 w-7 rounded-full ring-2 ring-offset-2 ring-offset-background transition-all duration-200 hover:scale-110',
                accent === a.id ? 'ring-foreground' : 'ring-transparent',
              )}
              style={{ backgroundColor: a.swatch }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const h = document.documentElement.scrollHeight - window.innerHeight
      setProgress(h > 0 ? window.scrollY / h : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const firstName = profile.name.split(' ')[0]

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent">
        <div
          className="scroll-progress h-full"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
      <header className="fixed inset-x-0 top-4 z-50 sm:top-6">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div
            className={cn(
              'flex h-14 items-center justify-between gap-4 rounded-2xl pl-5 pr-2 transition-all duration-500',
              scrolled
                ? 'border border-border bg-background/70 shadow-sm backdrop-blur-xl'
                : 'border border-transparent bg-transparent',
            )}
          >
            <a href="#hero" className="group flex items-baseline gap-0.5">
              <span className="font-display text-[1rem] font-bold tracking-tight text-foreground transition-opacity group-hover:opacity-70">
                {profile.name}
              </span>
              <span className="font-display text-lg font-bold leading-none text-accent">.</span>
            </a>

            <nav className="hidden items-center gap-1 md:flex">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-[0.9rem] font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-1">
              <AccentPicker />
              <ThemeToggle />
              <button
                type="button"
                aria-label="Open menu"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:text-foreground md:hidden"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          'fixed inset-0 z-40 flex flex-col justify-center bg-background px-8 transition-all duration-500 md:hidden',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        <nav className="flex flex-col gap-2">
          {links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="group py-2 font-display text-[2.5rem] font-bold leading-none tracking-tight text-foreground transition-all duration-500 hover:text-accent sm:text-[3rem]"
              style={{
                transitionDelay: open ? `${120 + i * 60}ms` : '0ms',
                transform: open ? 'translateY(0)' : 'translateY(20px)',
                opacity: open ? 1 : 0,
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p className="mt-12 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
          {firstName} — {profile.location}
        </p>
      </div>
    </>
  )
}
