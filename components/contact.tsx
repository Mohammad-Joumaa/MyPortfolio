import { ArrowUpRight, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/reveal'
import { BackToTopLink } from '@/components/back-to-top-link'
import { profile } from '@/lib/data'


export function Contact() {
  const year = new Date().getFullYear()
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden px-6 pb-8 pt-14 sm:px-10 sm:pt-20"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-muted-foreground sm:text-[0.7rem]">
            Contact
          </span>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mt-8 max-w-4xl font-display text-[clamp(2.4rem,8vw,5.5rem)] font-bold leading-[0.95] tracking-tight text-foreground text-balance">
            Let&apos;s build something{' '}
            <span className="relative inline-block">
              <span className="relative z-10 text-accent-3d">together</span>
              <span className="absolute -bottom-1 left-0 h-[6px] w-full bg-accent/40 sm:h-[8px]" />
            </span>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-12 sm:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="max-w-md text-[0.95rem] leading-relaxed text-muted-foreground sm:text-base">
                Have a project in mind, a question, or just want to connect? I&apos;m always open to
                discussing new opportunities and ideas — drop me a message and I&apos;ll get back to
                you promptly.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-10">
                <span className="block font-mono text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                  Email
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="group mt-3 inline-flex items-center gap-2 font-display text-[1rem] font-semibold tracking-tight text-accent sm:text-[1.1rem]"
                >
                  {profile.email}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-10">
                <span className="block font-mono text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                  Socials
                </span>
                <div className="mt-4 flex items-center gap-2">
                  {[
  { href: profile.github, label: 'GitHub', Icon: GithubIcon, external: true },
  { href: profile.linkedin, label: 'LinkedIn', Icon: LinkedinIcon, external: true },
  { href: `https://wa.me/${profile.whatsapp}`, label: 'WhatsApp', Icon: WhatsappIcon, external: true },
  {
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${encodeURIComponent('Let\'s connect')}`,
    label: 'Email',
    Icon: Mail,
    external: true,
  },
].map(({ href, label, Icon, external }) => (
                    <a
                      key={label}
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      aria-label={label}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-transparent hover:bg-accent hover:text-accent-foreground"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={160}>
              <div className="rounded-2xl border border-border bg-surface p-8 sm:p-10">
                <div className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-tight tracking-tight text-foreground text-balance">
                  {profile.name}
                </div>
                <p className="mt-2 font-mono text-[0.75rem] uppercase tracking-[0.2em] text-muted-foreground">
                  {profile.role}
                </p>
                <div className="mt-8 h-px w-full bg-border" />
                <dl className="mt-8 space-y-5">
                  <div className="flex items-center justify-between">
                    <dt className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-muted-foreground">
                      Location
                    </dt>
                    <dd className="font-display text-sm font-semibold text-foreground">
                      {profile.location}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-muted-foreground">
                      Availability
                    </dt>
                    <dd className="flex items-center gap-2 font-display text-sm font-semibold text-foreground">
                      <span className="h-2 w-2 rounded-full bg-accent" />
                      Open to work
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 flex justify-end sm:mt-24">
          <BackToTopLink />
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border py-8 sm:flex-row sm:items-center">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-muted-foreground">
            © {year} {profile.name}
          </p>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-muted-foreground">
            Designed &amp; built with care
          </p>
        </div>
      </div>
    </section>
  )
}