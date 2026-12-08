import { useEffect, useRef, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { site } from '../content/site'
import { clamp, subscribeScroll } from '../lib/motion'
import { HeroOrbit } from './HeroOrbit'
import { SplitHeading } from './SplitHeading'
import { Availability } from './SiteNav'

const delay = (ms: number) => ({ '--load-delay': `${ms}ms` }) as CSSProperties

/**
 * Typography-led introduction. Everything is readable immediately: words rise
 * into place within the first second, nothing waits on a loader. As the hero
 * scrolls away it drifts slightly and softens (tablet and up, motion allowed).
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const drift = window.matchMedia('(min-width: 48rem) and (prefers-reduced-motion: no-preference)')
    return subscribeScroll(() => {
      const y = window.scrollY
      if (drift.matches) section.style.setProperty('--hero-out', clamp(y / (section.offsetHeight * 0.9), 0, 1).toFixed(4))
      else section.style.removeProperty('--hero-out')
    })
  }, [])

  return (
    <section ref={sectionRef} aria-labelledby="hero-heading" className="relative container-page pt-10 pb-10 sm:pt-14 lg:pt-2 lg:pb-12">
      {/* One block holds the headline and the orbit, centred on each other. The intro and button form a second block under it. */}
      <div className="hero-drift flex items-center justify-between gap-10">
        <SplitHeading
          id="hero-heading"
          text={site.headline}
          delay={120}
          className="min-w-0 font-[family-name:var(--font-headline)] text-[clamp(1.75rem,0.9rem+3.2vw,4.1rem)] leading-[1.12] font-bold tracking-[-0.02em]"
        />
        <HeroOrbit className="load-in hidden w-[16.5rem] shrink-0 min-[1440px]:block" delay={650} />
      </div>

      <div className="hero-drift mt-8 flex flex-col gap-6 lg:mt-4 lg:flex-row lg:items-center lg:gap-10">
        <div className="max-w-prose load-in" style={delay(480)}>
          <p className="text-lede whitespace-pre-line text-ink-muted">{site.intro}</p>
          <Availability className="mt-5 lg:hidden" />
        </div>
        <div className="flex shrink-0 flex-wrap gap-3 load-in" style={delay(600)}>
          <Link to="/contact" className="btn-primary">
            Let’s talk <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
