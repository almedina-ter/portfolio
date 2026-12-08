import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, ArrowRight, ChevronLeft } from 'lucide-react'
import type { Project } from '../content/types'
import { subscribeScroll } from '../lib/motion'

/**
 * The breadcrumb and the project switcher. It sits in the page like any other row, and once the
 * page scrolls it stays at the top, so the next project is always one tap away. At rest it is
 * invisible: no fill and no line. When it is stuck it picks up a soft blurred fill and a hairline.
 * On phones it sits under the site header and shrinks to a back link and the two arrow buttons.
 */
// Icon only at rest. On hover or keyboard focus the label slides open beside the arrow.
const switchLink = 'btn-secondary group min-h-10 px-3 text-sm'
const switchLabel =
  'grid grid-cols-[0fr] opacity-0 transition-[grid-template-columns,opacity] duration-300 ease-out group-hover:grid-cols-[1fr] group-hover:opacity-100 group-focus-visible:grid-cols-[1fr] group-focus-visible:opacity-100 motion-reduce:transition-none'

export function ProjectBar({ project, projects }: { project: Project; projects: Project[] }) {
  const position = projects.indexOf(project)
  const next = projects.length > 1 ? projects[(position + 1) % projects.length] : null
  const previous = position > 0 ? projects[position - 1] : null
  const ref = useRef<HTMLDivElement>(null)
  const [stuck, setStuck] = useState(false)

  useEffect(
    () =>
      subscribeScroll(() => {
        const bar = ref.current
        if (!bar) return
        const top = parseFloat(getComputedStyle(bar).top) || 0
        setStuck(window.scrollY > 0 && bar.getBoundingClientRect().top <= top + 0.5)
      }),
    [],
  )

  return (
    <div
      ref={ref}
      className={`sticky top-16 z-20 mt-5 border-b transition-[background-color,border-color] duration-(--duration-ui) lg:top-0 lg:mt-6 ${
        stuck ? 'border-line bg-paper' : 'border-transparent bg-paper/0'
      }`}
    >
      <div className="container-page flex items-center justify-between gap-x-4 py-1">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-x-2 text-sm text-ink-muted">
            <li className="hidden sm:block">
              <Link to="/" className="inline-flex min-h-11 items-center transition-colors hover:text-ink">
                Portfolio
              </Link>
            </li>
            <li aria-hidden="true" className="hidden text-line-strong sm:block">
              /
            </li>
            <li>
              <Link
                to="/"
                state={{ scrollTo: 'work' }}
                className="inline-flex min-h-11 items-center gap-1 transition-colors hover:text-ink"
              >
                <ChevronLeft aria-hidden="true" className="-ml-1 size-4 sm:hidden" />
                Selected work
              </Link>
            </li>
            <li aria-hidden="true" className="hidden text-line-strong sm:block">
              /
            </li>
            <li aria-current="page" className="hidden text-ink sm:block">
              {project.title}
            </li>
          </ol>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {previous && (
            <Link to={`/work/${previous.slug}`} aria-label="View previous project" className={switchLink}>
              <ArrowLeft aria-hidden="true" className="size-4 shrink-0" />
              <span className={switchLabel}>
                <span className="overflow-hidden whitespace-nowrap">
                  <span className="pl-2">View previous project</span>
                </span>
              </span>
            </Link>
          )}
          {next && (
            <Link to={`/work/${next.slug}`} aria-label="View next project" className={switchLink}>
              <span className={switchLabel}>
                <span className="overflow-hidden whitespace-nowrap">
                  <span className="pr-2">View next project</span>
                </span>
              </span>
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
