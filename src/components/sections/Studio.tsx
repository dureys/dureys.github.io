const team = [
  {
    seat: 'Builders',
    who: 'Claude Code and Codex',
    body: 'They write the code for every product on this page. I set the scope and the business rules, and I review what they deliver.',
    proof: 'Every day',
  },
  {
    seat: 'Volume workers',
    who: 'Local models on my own machines',
    body: 'One desktop computer summarised 601 documents in six minutes, with no API cost and no data leaving the machine. Claude directs them and reviews what they return.',
    proof: '601 documents in 6 minutes',
  },
  {
    seat: 'Researchers',
    who: 'Agents that take cards from a task board',
    body: 'A card starts an agent on a private server. The agent does the work and reports back on the card, and I approve it. A research card comes back as a fact sheet with 10 sources.',
    proof: '10 sources in 5 minutes',
  },
  {
    seat: 'Memory',
    who: 'One knowledge base for all of them',
    body: 'Every agent reads and writes the same reviewed notes and decisions through MCP tools. No session starts from zero, and a second agent can pick up where the first one stopped.',
    proof: 'In daily use',
  },
];

const flow = ['Task card', 'Brief', 'Agent or plain code', 'Result on the card', 'I approve'];

const shipped = [
  {
    title: 'A weekly magazine',
    body: 'More than 30 issues, two every match week, on a hosted app with 37 automatic checks a day.',
  },
  {
    title: 'A task service',
    body: 'Turns a Telegram message into a task or a calendar entry. Runs every day and recovers when a write fails.',
  },
  {
    title: 'Lead finding for a textile business',
    body: 'An EU prospect list in about 30 minutes instead of days by hand. The rest of the sales desk is in build.',
  },
];

export function Studio() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="wrap pb-16 pt-10 md:pb-24 md:pt-16">
      <p className="mono-label mb-4">Dureys AI Studio · since December 2025</p>
      <h2 id="studio-title" className="max-w-5xl text-4xl font-medium leading-[1.03] md:text-6xl">
        My own studio: one person, <em className="text-accent">a team of AI agents.</em>
      </h2>
      <p className="mt-6 max-w-3xl text-xl leading-relaxed text-text-secondary">
        I decide what gets built and I check everything that ships. The building, the research
        and the volume work go to a team of AI agents. Each step goes to the cheapest worker that
        can do it: plain code first, then local models, then the big models.
      </p>

      <ol className="mt-12">
        {team.map((t, i) => (
          <li
            key={t.seat}
            className="grid grid-cols-1 gap-x-10 gap-y-2 border-t-2 border-ink py-7 lg:grid-cols-12"
          >
            <p className="font-mono text-sm text-text-muted lg:col-span-2 lg:pt-2">
              {String(i + 1).padStart(2, '0')} / {t.seat}
            </p>
            <h3 className="text-3xl font-medium leading-tight lg:col-span-4">{t.who}</h3>
            <p className="text-lg leading-relaxed text-text-secondary lg:col-span-4">{t.body}</p>
            <p className="font-display text-xl italic leading-snug text-accent lg:col-span-2 lg:pt-1 lg:text-right">
              {t.proof}
            </p>
          </li>
        ))}
      </ol>

      <ol
        aria-label="How a task flows through the studio"
        className="flex flex-wrap items-center gap-x-2.5 gap-y-2 border-y border-border-subtle py-3.5 text-sm font-medium"
      >
        {flow.map((step, n) => (
          <li key={step} className="flex items-center gap-2.5">
            {n > 0 && (
              <span aria-hidden="true" className="text-accent">
                →
              </span>
            )}
            {step}
          </li>
        ))}
      </ol>

      <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 lg:grid-cols-12">
        <aside className="bg-surface p-6 lg:col-span-5">
          <p className="mono-label mb-3">What a failure taught me</p>
          <p className="font-display text-[1.45rem] italic leading-snug">
            In one test every number was correct, yet the model had swapped winner and loser in 4 of
            6 matches. Since then code makes every judgement that can be checked, and the model
            only puts it into words.
          </p>
        </aside>

        <div className="lg:col-span-7">
          <p className="mono-label mb-3">What the studio has shipped</p>
          <ul>
            {shipped.map((s) => (
              <li key={s.title} className="border-t border-border-strong py-4 first:border-t-0 first:pt-0">
                <span className="text-lg font-medium">{s.title}.</span>{' '}
                <span className="text-lg leading-relaxed text-text-secondary">{s.body}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
