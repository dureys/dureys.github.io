import { SixMinutes } from '@/components/ui/SixMinutes';

const team = [
  {
    who: 'Claude Code and Codex build',
    body: 'They write the code. I set the scope and the business rules, and I review what they deliver.',
  },
  {
    who: 'Local models do the volume',
    body: 'Long, boring, private jobs run on my own machines. A bigger model directs them and reviews the result.',
  },
  {
    who: 'Research agents take cards',
    body: 'They live on a private server and pick up work from a board, like the run above.',
  },
  {
    who: 'One memory serves them all',
    body: 'Every agent reads and writes the same notes and decisions through MCP. No session starts from zero.',
  },
];

const shipped = [
  {
    title: 'A weekly magazine',
    body: 'More than 30 issues, two every match week, on a hosted app with 37 automatic checks a day.',
  },
  {
    title: 'Lead finding for a textile business',
    body: 'An EU prospect list in about 30 minutes instead of days by hand. The rest of the sales desk is in build.',
  },
  {
    title: 'A task service',
    body: 'Turns a Telegram message into a task or a calendar entry. Runs every day, asks back when a request is unclear and recovers when a write fails.',
    href: '/workflows/task-intake/',
    link: 'See how it behaves',
  },
];

export function Studio() {
  return (
    <section id="studio" aria-labelledby="studio-title">
      <div className="wrap pt-20 md:pt-32">
        <h2 id="studio-title" className="display max-w-5xl text-[clamp(2.7rem,6.6vw,6rem)]">
          One person, a whole team of agents.
        </h2>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-text-secondary">
          This is how I work every day in Dureys AI Studio, my own since December 2025. Each step goes to the
          cheapest worker that can do it: plain code first, then local models, then the big ones.
        </p>

        <ul className="mt-12 grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((t) => (
            <li key={t.who} className="border-t-4 border-ink pt-4">
              <h3 className="text-2xl leading-[1.08]">{t.who}</h3>
              <p className="mt-3 leading-relaxed text-text-secondary">{t.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 md:mt-20">
          <SixMinutes />
        </div>

        <h3 className="mt-16 text-3xl md:mt-20 md:text-4xl">What the studio has shipped</h3>
        <ul className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 lg:grid-cols-3">
          {shipped.map((s) => (
            <li key={s.title} className="text-lg leading-relaxed text-text-secondary">
              <span className="font-semibold text-text-primary">{s.title}.</span> {s.body}
              {s.href && (
                <a href={s.href} className="link ml-1.5 font-medium text-text-primary">
                  {s.link}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-20 bg-surface md:mt-28">
        <div className="wrap grid grid-cols-1 gap-x-14 gap-y-7 py-16 md:py-24 lg:grid-cols-12 lg:items-end">
          <h2 className="display text-[clamp(2.4rem,5.2vw,4.75rem)] lg:col-span-8">
            Every number was right. The model still swapped winner and loser in 4 of 6 matches.
          </h2>
          <p className="text-xl leading-relaxed text-text-secondary lg:col-span-4">
            That test changed how I build. Now code makes every judgement that can be checked, and
            the model only puts it into words.
          </p>
        </div>
      </div>
    </section>
  );
}
