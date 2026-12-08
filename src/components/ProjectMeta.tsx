import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../content/types'
import { CountUp } from './CountUp'

export function ProjectMeta({ project }: { project: Project }) {
  const rows = [
    ['Role', project.role],
    ['Team', project.team],
    ['Project status', project.status],
    ['My involvement', project.involvement],
    // An empty timeline ('') still shows the field, with a dash, until it is filled in.
    ['Timeline', project.timeline === '' ? '—' : project.timeline],
    ['Year', project.year],
    ['Platform', project.platform],
    ['Tools', project.tools?.join(', ')],
  ].filter((row): row is [string, string] => Boolean(row[1]))

  return (
    <>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-b border-line py-5 sm:flex sm:flex-wrap sm:justify-between sm:gap-x-10">
        {rows.map(([label, value]) => (
          <div key={label} className="min-w-0 sm:pr-4">
            <dt className="eyebrow">{label}</dt>
            <dd className="mt-2 text-[0.9375rem] leading-snug break-words">
              {value.split('\n').map((line, i) =>
                i === 0 ? (
                  <span key={i}>{line}</span>
                ) : (
                  // Lines after the first are supporting detail, set smaller and quieter.
                  <span key={i} className="mt-1 block max-w-[15rem] text-sm text-ink-subtle">
                    {line}
                  </span>
                ),
              )}
            </dd>
          </div>
        ))}
        {project.website && (
          <div className="min-w-0">
            <dt className="eyebrow">Website</dt>
            <dd className="mt-2 text-[0.9375rem] leading-snug">
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-1 break-all"
              >
                {project.website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </dd>
          </div>
        )}
      </dl>
      {project.teams && project.teams.length > 0 && (
        <section aria-labelledby="team-structure" className="mt-5">
          <h2 id="team-structure" className="eyebrow">
            Team structure
          </h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {project.teams.map((team) => (
              <li key={team.name} className="rounded-lg border border-line bg-surface/60 p-4">
                <p className="font-display text-[2rem] leading-none tabular-nums">
                  <CountUp value={team.count} duration={900} />
                </p>
                <p className="mt-2 text-sm text-ink-muted">{team.unit}</p>
                <p className="mt-4 border-t border-line pt-3 font-medium">{team.name}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
