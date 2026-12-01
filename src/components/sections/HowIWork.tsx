const points = [
  {
    title: 'One seat, several jobs.',
    body: 'In every company I ended up as a one person unit: product owner, product manager, admin and builder, usually two or three of those at once. At ubitricity the whole team was three people. At Andercore I led the Salesforce admins and developers and still built the AI workflows myself.',
  },
  {
    title: 'AI agents are my build team.',
    body: 'I direct Claude Code and Codex to write the code. I own what gets built, the business rules, and the check that the result behaves the way the business needs. I say this openly because it is the point: one person can now ship what used to need a small team, as long as someone owns the judgement.',
  },
  {
    title: 'I start where the users sit.',
    body: 'The lead research tool came out of shadowing sales reps. The support routing began with a few pilot categories. A workflow is finished when the people responsible for it use it, so training and feedback are part of the build and not an afterthought.',
  },
];

const tools = ['Claude Code', 'Codex', 'OpenAI API', 'MCP', 'n8n', 'Make', 'Zapier', 'Salesforce'];
const code = ['Python', 'SQL', 'FastAPI', 'PostgreSQL', 'Docker'];

export function HowIWork() {
  return (
    <section id="how" aria-labelledby="how-title" className="bg-surface">
      <div className="wrap py-16 md:py-24">
        <p className="mono-label mb-4">How I work</p>
        <h2 id="how-title" className="max-w-5xl text-4xl font-medium leading-[1.03] md:text-6xl">
          Most AI projects stall between the slide and the daily habit.{' '}
          <em className="text-accent">I work in that gap.</em>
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
