import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { TechMarquee } from '@/components/tech-marquee'
import { ExperienceStatement } from '@/components/experience-statement'
import { About } from '@/components/about'
import { Experience } from '@/components/experience'
import { Work } from '@/components/work'
import { Contact } from '@/components/contact'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <TechMarquee />
        <ExperienceStatement />
        <About />
        <Experience />
        <Work />
        <Contact />
      </main>
    </>
  )
}