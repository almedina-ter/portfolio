import { useRef, type CSSProperties } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, Lock } from 'lucide-react'
import { getProject, publishedProjects } from '../content/projects'
import { CaseStudySection } from '../components/CaseStudySection'
import { ContactSection } from '../components/ContactSection'
import { HeroOrbit } from '../components/HeroOrbit'
import { Media } from '../components/Media'
import { ProjectBar } from '../components/ProjectBar'
import { ProjectMeta } from '../components/ProjectMeta'
import { ReadingProgress } from '../components/ReadingProgress'
import { Reveal } from '../components/Reveal'
import { SampleTag } from '../components/SampleTag'
import { SplitHeading } from '../components/SplitHeading'
import { scrollToId } from '../lib/scroll'
import { useActiveSection } from '../lib/useActiveSection'
import { useDocumentMeta } from '../lib/useDocumentMeta'
import { NotFound } from './NotFound'

export function CaseStudy() {
  const { slug } = useParams()
  const project = getProject(slug)
  useDocumentMeta(project?.title ?? 'Project not found', project?.summary)
  const activeSection = useActiveSection(project?.sections.map((section) => section.id) ?? [])
  const storyRef = useRef<HTMLDivElement>(null)

  if (!project) return <NotFound />

  const position = publishedProjects.indexOf(project)
  const next = publishedProjects.length > 1 ? publishedProjects[(position + 1) % publishedProjects.length] : null
  // Top-level sections count 01, 02, 03. Sub-sections count from their parent: 03.1, 03.2.
  const numbers = project.sections.reduce<{ top: number; sub: number; labels: string[] }>(
    (acc, section) => {
      const top = section.nested && acc.top > 0 ? acc.top : acc.top + 1
      const sub = section.nested && acc.top > 0 ? acc.sub + 1 : 0
      const label = String(top).padStart(2, '0') + (sub ? `.${sub}` : '')
      return { top, sub, labels: [...acc.labels, label] }
    },
    { top: 0, sub: 0, labels: [] },
  ).labels
  const delay = (ms: number) => ({ '--load-delay': `${ms}ms` }) as CSSProperties
  // The header shows only the first sentence of the summary; cards keep the full text.
  const sentences = (project.summary ?? '')
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean)
    .slice(0, 1)

  return (
    <article>
      <ReadingProgress target={storyRef} />
      <ProjectBar project={project} projects={publishedProjects} />
      <header className="container-page">
        {project.sample === true && (
          <div className="mt-6 flex flex-wrap items-center gap-3 load-in">
            <SampleTag />
          </div>
        )}
        <SplitHeading text={project.title} delay={100} className={`${project.sample === true ? 'mt-4' : 'mt-8'} font-display text-title`} />
        <div className={`mt-4 text-lede load-in ${project.summary ? 'text-ink-muted' : 'text-ink-subtle'}`} style={delay(380)}>
          {sentences.length ? sentences.map((sentence) => <p key={sentence}>{sentence}</p>) : <p>Description coming soon.</p>}
        </div>
        <nav
          aria-label="Sections"
          className="-mx-gutter mt-6 overflow-x-auto px-gutter [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden"
        >
          <ul className="flex gap-2 pb-1">
            {project.sections.map((section) => (
              <li key={section.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => scrollToId(section.id)}
                  className="min-h-10 rounded-full border border-line-strong px-4 text-sm text-ink-muted transition-colors hover:border-ink hover:text-ink"
                >
                  {section.label ?? section.heading}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <div ref={storyRef} className="container-page mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-12">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-20">
            <p className="eyebrow mb-4 font-semibold text-ink!">On this page</p>
            <ul className="space-y-1 text-sm">
              {project.sections.map((section) => {
                return (
                  <li key={section.id} className={section.nested ? 'relative ml-1.5 pl-4' : undefined}>
                    {section.nested && (
                      /* A small elbow marking this entry as a sub-section of the one above. It darkens when active. */
                      <span
                        aria-hidden="true"
                        className={`absolute top-1/2 left-0 size-1.5 -translate-y-[0.55rem] rounded-bl-[2px] border-b border-l transition-colors duration-(--duration-ui) ${
                          activeSection === section.id ? 'border-ink' : 'border-line-strong'
                        }`}
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => scrollToId(section.id)}
                      aria-current={activeSection === section.id ? 'location' : undefined}
                      className={`group flex min-h-9 items-center gap-2 py-1 text-left transition-colors duration-(--duration-micro) ${
                        activeSection === section.id ? 'text-ink' : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {/* Top-level entries get a growing dash. Sub-sections keep the same spacing but use their elbow as the marker. */}
                      <span
                        aria-hidden="true"
                        className={`h-px transition-all duration-(--duration-ui) ease-out ${
                          section.nested
                            ? 'w-0'
                            : activeSection === section.id
                              ? 'bg-gradient-brand w-4'
                              : 'w-0 bg-line-strong group-hover:w-2'
                        }`}
                      />
                      {section.label ?? section.heading}
                    </button>
                  </li>
                )
              })}
            </ul>
            <HeroOrbit className="mt-12 w-[7.5rem]" markClass="h-[1.7rem]" />
          </div>
        </nav>

        <div className="min-w-0">
          <div className="space-y-5 lg:space-y-6">
            {project.confidentiality && (
              <Reveal
                as="aside"
                aria-label="Confidentiality"
                className="flex gap-3 rounded-lg border border-line bg-surface/60 px-4 py-3.5 text-[0.9375rem] text-ink-muted"
              >
                <Lock aria-hidden="true" className="mt-1 size-4 shrink-0" />
                <p>{project.confidentiality}</p>
              </Reveal>
            )}
            <ProjectMeta project={project} />
            <Reveal variant="media">
              <Media
                asset={project.hero}
                priority
                parallax="zoom"
                sizes="(min-width: 1024px) 60vw, 100vw"
                hint={`public/images/projects/${project.slug}/hero.webp`}
              />
            </Reveal>
          </div>
          <div className="mt-10 space-y-10 lg:mt-12 lg:space-y-14">
            {project.sections.map((section, index) => (
              <CaseStudySection key={section.id} section={section} number={numbers[index]} slug={project.slug} />
            ))}
          </div>
        </div>
      </div>

      {next && (
        <nav aria-label="Next project" className="container-page mt-16 lg:mt-24">
          <Link
            to={`/work/${next.slug}`}
            className="group rule-draw rule-draw-top grid gap-8 border-b border-line py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:items-center lg:py-14"
          >
            <Reveal as="span" variant="stagger" className="block">
              <span className="eyebrow flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-px w-3 bg-line-strong transition-all duration-(--duration-ui) ease-out group-hover:w-8 group-hover:bg-accent"
                />
                Next project
              </span>
              <span className="mt-4 block font-display text-title text-balance">
                <span className="title-sweep">{next.title}</span>
              </span>
              <span className="mt-6 inline-flex items-center gap-3 text-sm font-medium">
                Read next
                <span className="inline-flex size-9 items-center justify-center rounded-full border border-line-strong transition-colors duration-(--duration-micro) group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                  <ArrowRight aria-hidden="true" className="size-4" />
                </span>
              </span>
            </Reveal>
            <span aria-hidden="true" className="hidden overflow-hidden rounded-lg md:block">
              <Media
                asset={next.thumbnail}
                sizes="22rem"
                className="transition-[border-color] duration-(--duration-ui) group-hover:border-ink-subtle"
                imgClassName="transition-[scale] duration-(--duration-large) ease-out motion-safe:group-hover:scale-[1.05]"
              />
            </span>
          </Link>
        </nav>
      )}

      <div className="container-page mt-10">
        <Link to="/" state={{ scrollTo: 'work' }} className="btn-secondary">
          <ArrowLeft aria-hidden="true" className="size-4" /> Back to Selected work
        </Link>
      </div>

      <ContactSection className="pt-section" />
    </article>
  )
}
