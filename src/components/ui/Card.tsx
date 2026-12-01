import { Badge } from './Badge';
import type { Project } from '@/types';
import { ownership } from '@/data/ownership';

interface CardProps {
  project: Project;
  index?: number;
}

/** One case study, set as an editorial entry: no box, a rule on top, numbers in the margin. */
export function Card({ project, index }: CardProps) {
  const dive = project.deepDive;
  const owned = ownership[project.id];

  return (
    <article className="grid grid-cols-1 gap-x-10 gap-y-5 border-t border-ink py-10 md:py-12 lg:grid-cols-12">
      <div className="lg:col-span-3">
        {index !== undefined && (
          <p className="font-mono text-sm text-text-muted">{String(index).padStart(2, '0')}</p>
        )}
        {dive && (
          <>
            <p className="mt-2 text-sm font-medium">{dive.status}</p>
            {dive.timeframe && <p className="text-sm text-text-muted">{dive.timeframe}</p>}
          </>
        )}
      </div>

      <div className="lg:col-span-9">
        <h2 className="text-3xl font-medium leading-[1.1] md:text-4xl">{project.title}</h2>

        {project.impact && (
          <p className="mt-4 font-display text-2xl italic leading-snug text-accent">{project.impact}</p>
        )}

        <p className="mt-5 max-w-2xl text-lg leading-relaxed">{project.description}</p>

        {owned && (
          <p className="mt-4 max-w-2xl leading-relaxed text-text-secondary">
            <span className="font-medium text-text-primary">What I owned: </span>
            {owned.scope}
          </p>
        )}

        {dive?.flow && (
          <ol aria-label="Flow" className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm">
            {dive.flow.map((step, i) => (
              <li key={step} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true" className="text-text-muted">→</span>}
                <span className="border-b border-border-strong pb-0.5">{step}</span>
              </li>
            ))}
          </ol>
        )}

        {project.id === 'task-calendar' && (
          <a href="/workflows/task-intake/" className="link mt-4 inline-block py-3 font-medium">
            Walk through how it behaves
          </a>
        )}

        <details className="group mt-7 max-w-2xl">
          <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-3 text-sm font-medium">
            <span
              aria-hidden="true"
              className="flex h-6 w-6 items-center justify-center border border-ink text-base leading-none transition-colors duration-200 group-open:bg-ink group-open:text-paper"
            >
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">×</span>
            </span>
            {dive ? 'Problem, build and tradeoffs' : 'How it works'}
          </summary>

          {dive ? (
            <div className="mt-6 space-y-6">
              <div>
                <p className="mono-label mb-2">The problem</p>
                <p className="leading-relaxed text-text-secondary">{dive.problem}</p>
              </div>
              <div>
                <p className="mono-label mb-2">What I built</p>
                <p className="leading-relaxed text-text-secondary">{dive.solution}</p>
              </div>
              {owned && (
                <div>
                  <p className="mono-label mb-2">Getting it used</p>
                  <p className="leading-relaxed text-text-secondary">{owned.delivery}</p>
                </div>
              )}
              <div>
                <p className="mono-label mb-2">Tradeoffs</p>
                <ul className="space-y-2">
                  {dive.tradeoffs.map((t) => (
                    <li key={t.head} className="leading-relaxed text-text-secondary">
                      <span className="font-medium text-text-primary">{t.head},</span> because {t.because}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mono-label mb-2">Outcome</p>
                <p className="leading-relaxed text-text-secondary">{dive.impactDetail}</p>
              </div>
              <div>
                <p className="mono-label mb-2">What I would watch next</p>
                <ul className="list-disc space-y-1 pl-5 text-text-secondary">
                  {dive.watchNext.map((w) => (
                    <li key={w} className="leading-relaxed">
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <p className="mt-4 leading-relaxed text-text-secondary">{project.longDescription}</p>
          )}
        </details>

        <div className="mt-7 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        {(project.githubUrl || project.liveUrl) && (
          <p className="mt-5 flex gap-5 text-sm">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="link">
                Code on GitHub
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link">
                Live
              </a>
            )}
          </p>
        )}
      </div>
    </article>
  );
}
