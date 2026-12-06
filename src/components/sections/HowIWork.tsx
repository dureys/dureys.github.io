const points = [
  {
    title: 'Someone who already knows how your teams work.',
    body: 'Seven years on the systems behind sales, customer support, logistics, supply chain and finance. I do not need months to learn where the hours go, so I find the problem worth solving quickly. In every company I held two or three roles at once: product owner, product manager, admin and builder.',
  },
  {
    title: 'A builder who works like a small team.',
    body: 'I direct several AI agents at once. Claude Code and Codex write the code. I own what gets built, the business rules, and the check on everything that ships. I say this openly because it is the point: one person now delivers what used to need a small team, as long as someone owns the judgement.',
  },
  {
    title: 'Tools your people actually use.',
    body: 'The lead research tool came out of sitting with sales reps. The support routing began with a few pilot categories and grew from there. I treat training and feedback as part of the build, because a tool nobody uses is worth nothing.',
  },
];

const tools = ['Claude Code', 'Codex', 'OpenAI API', 'MCP', 'n8n', 'Make', 'Zapier', 'Salesforce'];
const code = ['Python', 'SQL', 'FastAPI', 'PostgreSQL', 'Docker'];

export function HowIWork() {
  return (
    <section id="how" aria-labelledby="how-title" className="bg-surface">
      <div className="wrap py-16 md:py-24">
        <p className="mono-label mb-4">Why hire me</p>
        <h2 id="how-title" className="max-w-5xl text-4xl font-medium leading-[1.03] md:text-6xl">
          Most AI projects stall between the demo and the daily routine.{' '}
          <em className="text-accent">Here is what you get with me.</em>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-3">
          {points.map((p, i) => (
            <div key={p.title} className="border-t-2 border-ink pt-5">
              <p className="font-mono text-sm text-text-muted">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-3 text-3xl font-medium leading-[1.08]">{p.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-text-secondary">{p.body}</p>
            </div>
          ))}
        </div>

        <dl className="mt-12 grid grid-cols-1 gap-x-10 gap-y-6 border-t border-border-strong pt-7 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <dt className="mono-label mb-3">Tools I use every day</dt>
            <dd className="font-display text-2xl leading-snug md:text-3xl">{tools.join(' · ')}</dd>
          </div>
          <div>
            <dt className="mono-label mb-3">Code I manage with AI support</dt>
            <dd className="font-display text-2xl leading-snug md:text-3xl">{code.join(' · ')}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
