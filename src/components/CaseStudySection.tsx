import { ArrowDown, ArrowRight } from 'lucide-react'
import type { CaseStudySection as Section, DesignItem } from '../content/types'
import { CountUp } from './CountUp'
import { FlowChart } from './FlowChart'
import { ImageGallery } from './ImageGallery'
import { Media } from './Media'
import { Reveal } from './Reveal'
import { SplitHeading } from './SplitHeading'

interface CaseStudySectionProps {
  section: Section
  number: string
  slug: string
}

function Intro({ text }: { text?: string }) {
  return text ? <p className="text-lede text-ink-muted">{text}</p> : null
}

/** Stacked design items: text and supporting points above a full-width image. */
function StackedItems({ items, hintBase }: { items: DesignItem[]; hintBase: string }) {
  return (
    <ol className="space-y-12 lg:space-y-14">
      {items.map((item, i) => (
        <li key={i}>
          {(item.title || item.rationale || (item.points && item.points.length > 0)) && (
            <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10">
              {/* Without points, the text spans the full width of the image below it. */}
              <div className={item.points && item.points.length > 0 ? undefined : 'md:col-span-2'}>
                {item.title && (
                  <h3 className="text-xl font-medium">
                    <span aria-hidden="true" className="mr-3 font-number text-xs text-ink-subtle">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {item.title}
                  </h3>
                )}
                {item.rationale && <p className={item.title ? 'mt-3 text-ink-muted' : 'text-ink-muted'}>{item.rationale}</p>}
              </div>
              {item.points && item.points.length > 0 && (
                <ul className="divide-y divide-line text-[0.9375rem] text-ink-muted">
                  {item.points.map((point, j) => (
                    <li key={j} className="flex gap-3 py-2.5 first:pt-0 last:pb-0">
                      <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          {item.media && (
            <div className={item.title || item.rationale || item.points?.length ? 'mt-8' : undefined}>
              <ImageGallery images={[item.media]} layout="stack" hintBase={`${hintBase}-${i + 1}`} />
            </div>
          )}
        </li>
      ))}
    </ol>
  )
}

/** Challenges, each paired with the opportunity it opened. */
function ChallengeItems({ items }: { items: { challenge: string; opportunity: string }[] }) {
  return (
    <Reveal as="ol" variant="stagger" className="divide-y divide-line">
      {items.map((item, i) => (
        <li key={i} className="grid gap-4 py-6 first:pt-0 last:pb-0 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-8">
          <div>
            <p className="eyebrow">
              <span aria-hidden="true" className="mr-3 font-number">
                {String(i + 1).padStart(2, '0')}
              </span>
              Challenge
            </p>
            <p className="mt-2 text-lg">{item.challenge}</p>
          </div>
          <ArrowRight aria-hidden="true" className="hidden size-5 text-accent md:mt-7 md:block" />
          <div className="rounded-lg bg-surface/60 p-4 md:-my-1">
            <p className="eyebrow">Opportunity</p>
            <p className="mt-2 text-lg text-ink-muted">{item.opportunity}</p>
          </div>
        </li>
      ))}
    </Reveal>
  )
}

/** One case-study section. The layout adapts to the kind of content. */
export function CaseStudySection({ section, number, slug }: CaseStudySectionProps) {
  const headingId = `${section.id}-heading`
  const assetFolder = `images/projects/${slug}`

  return (
    <section id={section.id} aria-labelledby={headingId} className="scroll-mt-32 lg:scroll-mt-24">
      <Reveal variant="fade" className="rule-draw rule-draw-top pt-6 lg:pt-7">
        <p className="eyebrow flex gap-3">
          <span aria-hidden="true" className="font-number">
            {number}
          </span>
          {section.label}
        </p>
        <SplitHeading as="h2" id={headingId} text={section.heading} delay={60} inView className="mt-3 font-display text-heading" />
      </Reveal>

      <Reveal delay={160} className="mt-6 space-y-6 lg:mt-7">
        {section.kind === 'text' && (
          <>
            <div className="space-y-5 text-ink-muted [&>p:first-child]:text-lede [&>p:first-child]:text-ink">
              {section.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            {section.media && <ImageGallery images={[section.media]} layout="stack" hintBase={`${assetFolder}/${section.id}`} />}
          </>
        )}

        {section.kind === 'list' && (
          <div className="space-y-6">
            {section.body?.length ? (
              <div className="space-y-5 text-ink-muted [&>p:first-child]:text-lede [&>p:first-child]:text-ink">
                {section.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            ) : null}
            {section.stats && (
              <ul className="grid grid-cols-3 gap-3 sm:gap-4">
                {section.stats.map((stat) => (
                  <li key={stat.label} className="rounded-lg border border-line bg-surface/60 p-4 sm:p-6">
                    <p className="font-display text-[2rem] leading-none tabular-nums sm:text-[2.75rem]">
                      <CountUp value={stat.value} />
                    </p>
                    <p className="mt-3 text-sm font-medium text-ink-muted">{stat.label}</p>
                  </li>
                ))}
              </ul>
            )}
            {section.body?.length ? section.intro && <p className="font-medium">{section.intro}</p> : <Intro text={section.intro} />}
            <ul className="divide-y divide-line">
              {section.items.map((item, i) => (
                <li key={i} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                  <span aria-hidden="true" className="mt-1 font-number text-xs text-ink-subtle">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {typeof item === 'string' ? (
                    <span>{item}</span>
                  ) : (
                    <span className="text-ink-muted">
                      <strong className="font-medium text-ink">{item.title}:</strong> {item.detail}
                      {item.list && (
                        <ol className="mt-3 space-y-1.5 text-ink">
                          {item.list.map((entry, j) => (
                            <li key={j} className="flex items-baseline gap-3">
                              <span aria-hidden="true" className="font-number text-xs text-ink-subtle">
                                {j + 1}.
                              </span>
                              {entry}
                            </li>
                          ))}
                        </ol>
                      )}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {section.kind === 'insights' && (
          <>
            <div>
              <Intro text={section.intro} />
            </div>
            <Reveal
              as="ol"
              variant="stagger"
              className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 xl:grid-cols-3"
            >
              {section.items.map((item, i) => (
                <li key={i} className="bg-paper p-6">
                  <p aria-hidden="true" className="font-number text-xs text-ink-subtle">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-6 text-lg font-medium">{item.title}</h3>
                  <p className="mt-2 text-[0.9375rem] text-ink-muted">{item.detail}</p>
                </li>
              ))}
            </Reveal>
          </>
        )}

        {section.kind === 'challenges' && (
          <>
            <div>
              <Intro text={section.intro} />
            </div>
            <ChallengeItems items={section.items} />
          </>
        )}

        {section.kind === 'process' && (
          <>
            <div>
              <Intro text={section.intro} />
            </div>
            {/* Steps with images run as full-width rows so sketches and wireframes stay large; text-only steps sit in columns. */}
            <Reveal
              as="ol"
              variant="stagger"
              className={section.steps.some((step) => step.media) ? 'space-y-12' : 'grid gap-x-8 gap-y-12 md:grid-cols-2 xl:grid-cols-3'}
            >
              {section.steps.map((step, i) => (
                <li key={i} className={step.media ? 'grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10' : ''}>
                  <div>
                    <p className="font-number text-xs text-ink-subtle">Step {String(i + 1).padStart(2, '0')}</p>
                    <h3 className="mt-3 text-xl font-medium">{step.title}</h3>
                    <p className="mt-2 text-ink-muted">{step.detail}</p>
                  </div>
                  {step.media && (
                    <Reveal variant="media" className="overflow-hidden rounded-lg">
                      <div className="reveal-zoom">
                        <Media
                          asset={step.media}
                          sizes="(min-width: 768px) 45vw, 100vw"
                          hint={`public/${assetFolder}/process-${i + 1}.webp`}
                        />
                      </div>
                    </Reveal>
                  )}
                </li>
              ))}
            </Reveal>
          </>
        )}

        {section.kind === 'decisions' && (
          <>
            <div>
              <Intro text={section.intro} />
            </div>
            {section.layout === 'stacked' ? (
              <StackedItems items={section.items} hintBase={`${assetFolder}/${section.id}`} />
            ) : (
              <ol className="space-y-12">
                {section.items.map((item, i) => (
                  <li key={i} className={item.media ? 'grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10' : undefined}>
                    <div>
                      <h3 className="text-xl font-medium">
                        <span aria-hidden="true" className="mr-3 font-number text-xs text-ink-subtle">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {item.title}
                      </h3>
                      <p className="mt-3 text-ink-muted">{item.rationale}</p>
                      {item.points && item.points.length > 0 && (
                        <ul className="mt-4 space-y-2 text-[0.9375rem] text-ink-muted">
                          {item.points.map((point, j) => (
                            <li key={j} className="flex gap-3">
                              <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    {item.media && (
                      <Reveal variant="media" className="overflow-hidden rounded-lg">
                        <div className="reveal-zoom">
                          <Media
                            asset={item.media}
                            sizes="(min-width: 768px) 45vw, 100vw"
                            hint={`public/${assetFolder}/${section.id}-${i + 1}.webp`}
                          />
                        </div>
                      </Reveal>
                    )}
                  </li>
                ))}
              </ol>
            )}
          </>
        )}

        {section.kind === 'flow' && (
          <>
            {section.body && (
              <div className="space-y-5 text-ink-muted [&>p:first-child]:text-lede [&>p:first-child]:text-ink">
                {section.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            )}
            <FlowChart root={section.root} areas={section.areas} />
          </>
        )}

        {section.kind === 'screens' && (
          <>
            <div className="space-y-5 text-ink-muted [&>p:first-child]:text-lede [&>p:first-child]:text-ink">
              {section.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <ol className="space-y-16 pt-4 lg:space-y-20">
              {section.screens.map((screen, i) => (
                <li key={i}>
                  {screen.trigger && (
                    <p className="mb-8 flex items-center gap-3 text-sm text-ink-muted">
                      <ArrowDown aria-hidden="true" className="size-4 shrink-0 text-accent" />
                      {screen.trigger}
                      <span aria-hidden="true" className="h-px flex-1 bg-line" />
                    </p>
                  )}
                  <h3 className="mb-6 text-xl font-medium">{screen.title}</h3>
                  <ImageGallery images={[screen.media]} layout="stack" hintBase={`${assetFolder}/${section.id}-${i + 1}`} />
                  <ul className="mt-8 grid gap-x-12 gap-y-3 text-[0.9375rem] text-ink-muted sm:grid-cols-2">
                    {screen.notes.map((note, j) => (
                      <li key={j} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" />
                        {note}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            {section.challenges && (
              <div className="border-t border-line pt-10 lg:pt-12">
                <h3 className="mb-8 text-xl font-medium">Challenges</h3>
                <ChallengeItems items={section.challenges} />
              </div>
            )}
          </>
        )}

        {section.kind === 'gallery' && (
          <>
            {section.intro && (
              <div>
                <Intro text={section.intro} />
              </div>
            )}
            <ImageGallery images={section.images} layout={section.layout} hintBase={`${assetFolder}/${section.id}`} />
          </>
        )}

        {section.kind === 'outcomes' && (
          <>
            <div>
              <Intro text={section.intro} />
            </div>
            <Reveal as="ul" variant="stagger" className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {section.items.map((item, i) => (
                <li key={i}>
                  {item.value && <p className="font-display text-[2.75rem] leading-none">{item.value}</p>}
                  <p className={`${item.value ? 'mt-3' : section.items.some((entry) => entry.value) ? 'sm:pt-14' : ''} text-ink-muted`}>
                    {item.detail}
                  </p>
                </li>
              ))}
            </Reveal>
          </>
        )}
      </Reveal>
    </section>
  )
}
