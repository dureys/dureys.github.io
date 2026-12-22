const points = [
  {
    title: 'I already know how your teams work',
    body: 'Seven years on the systems behind sales, support, logistics, supply chain and finance. I do not need months to find where the hours go.',
  },
  {
    title: 'You get the output of a small team',
    body: 'Claude Code and Codex write the code, several of them at once. I decide what gets built, set the business rules and check it before it ships.',
  },
  {
    title: 'People use what I build',
    body: 'The lead research came out of sitting with sales reps. The support routing began with a few categories and grew. Training and feedback are part of the build.',
  },
];

const tools = ['Claude Code', 'Codex', 'OpenAI API', 'MCP', 'n8n', 'Make', 'Zapier', 'Salesforce'];
const code = ['Python', 'SQL', 'FastAPI', 'PostgreSQL', 'Docker'];

export function HowIWork() {
  return (
    <section id="how" aria-labelledby="how-title" className="wrap pt-20 md:pt-32">
      <h2 id="how-title" className="display max-w-5xl text-[clamp(2.7rem,6.6vw,6rem)]">
        A demo is fun. People using it every day is more fun.
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-3">
        {points.map((p) => (
          <div key={p.title} className="border-t-4 border-ink pt-4">
            <h3 className="text-3xl leading-[1.05]">{p.title}</h3>
            <p className="mt-4 text-lg leading-relaxed text-text-secondary">{p.body}</p>
          </div>
        ))}
      </div>

      <dl className="mt-14 grid grid-cols-1 gap-x-10 gap-y-7 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <dt className="mono-label mb-2">Tools I work with</dt>
          <dd className="text-2xl font-semibold leading-snug [font-stretch:88%]">{tools.join(', ')}</dd>
        </div>
        <div>
          <dt className="mono-label mb-2">Code I manage with AI support</dt>
          <dd className="text-2xl font-semibold leading-snug [font-stretch:88%]">{code.join(', ')}</dd>
        </div>
      </dl>
    </section>
  );
}
