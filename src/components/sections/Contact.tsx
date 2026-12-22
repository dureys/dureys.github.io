import { personalInfo, cvFiles } from '@/data/personal';

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-poster text-ink">
      <div className="wrap py-20 md:py-28">
        <h2
          id="contact-title"
          className="display max-w-6xl text-[clamp(3.2rem,9vw,8.5rem)] text-white"
        >
          Got an idea that should be a tool by now?
        </h2>

        <a
          href={`mailto:${personalInfo.email}`}
          className="mt-10 inline-block break-all bg-ink px-6 py-4 text-2xl font-bold text-white transition-colors duration-200 [font-stretch:85%] hover:bg-white hover:text-ink md:px-8 md:py-5 md:text-4xl"
        >
          {personalInfo.email}
        </a>

        <p className="mt-6 max-w-xl text-xl font-medium leading-snug">
          I am looking for an AI builder, automation, deployment or AI product role inside a company.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t-2 border-ink pt-8 sm:grid-cols-3">
          <div>
            <p className="mb-2 font-bold">Based in</p>
            <p>Berlin, Germany</p>
            <p>German and Turkish citizen</p>
            <p>Full EU work rights</p>
            <p>Available now</p>
          </div>
          <div>
            <p className="mb-2 font-bold">Languages</p>
            <p>English, C2</p>
            <p>German, B1</p>
            <p>Turkish, native</p>
          </div>
          <div id="cv">
            <p className="mb-2 font-bold">Elsewhere and CV</p>
            <ul>
              <li>
                <a href={personalInfo.linkedin} className="inline-block py-2.5 underline decoration-ink/50 underline-offset-4 hover:decoration-ink">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={personalInfo.github} className="inline-block py-2.5 underline decoration-ink/50 underline-offset-4 hover:decoration-ink">
                  GitHub
                </a>
              </li>
              {cvFiles.map((f) => (
                <li key={f.href}>
                  <a href={f.href} className="inline-block py-2.5 underline decoration-ink/50 underline-offset-4 hover:decoration-ink">
                    {f.label} (PDF)
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
