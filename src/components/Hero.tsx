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
      className="relative container-page pt-14 pb-10 sm:pt-20 lg:pt-10 lg:pb-12"
    >
      <div className="hero-drift relative">
        <div className="flex flex-col">
          <p className="eyebrow load-in">
            {site.role}
            {site.location ? ` · ${site.location}` : ''}
          </p>
          <SplitHeading id="hero-heading" text={site.headline} delay={120} className="mt-6 font-sans text-display leading-[0.98] font-normal tracking-[-0.055em]" />
        </div>
        <HeroOrbit className="load-in absolute top-0 right-0 hidden w-[16.5rem] min-[1440px]:block" delay={650} />
      </div>

      <div className="hero-drift mt-10 lg:mt-8">
        <div className="max-w-prose load-in" style={delay(480)}>
          <p className="text-lede whitespace-pre-line text-ink-muted">{site.intro}</p>
          <Availability className="mt-5 lg:hidden" />
        </div>
        <div className="mt-6 flex flex-wrap gap-3 load-in" style={delay(600)}>
          <Link to="/contact" className="btn-primary">
            Let’s talk <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
