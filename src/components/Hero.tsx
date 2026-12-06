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
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative container-page pt-14 pb-16 sm:pt-20 lg:pt-28 lg:pb-16"
    >
      <div className="hero-drift grid items-stretch gap-x-10 min-[1440px]:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex flex-col min-[1440px]:min-h-[16.5rem] min-[1440px]:justify-center">
          <p className="eyebrow load-in">
            {site.role}
            {site.location ? ` · ${site.location}` : ''}
          </p>
          <SplitHeading id="hero-heading" text={site.headline} delay={120} className="mt-6 font-display text-display leading-[1.16]" />
        </div>
        <HeroOrbit className="load-in hidden w-[16.5rem] self-start min-[1440px]:block" delay={650} />
      </div>

      <div className="hero-drift mt-14 lg:mt-20">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
          <div className="max-w-prose load-in" style={delay(480)}>
            <p className="text-lede whitespace-pre-line text-ink-muted">{site.intro}</p>
            <Availability className="mt-5 lg:hidden" />
          </div>
          <div className="flex flex-wrap gap-3 load-in" style={delay(600)}>
            <Link to="/contact" className="btn-primary">
              Let’s talk <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
