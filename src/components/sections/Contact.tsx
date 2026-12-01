import { personalInfo } from '@/data/personal';

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ink text-paper">
      <div className="wrap py-20 md:py-28">
        <p className="mb-8 text-[11px] font-medium uppercase tracking-[0.14em] text-paper/60">Contact</p>
        <h2
          id="contact-title"
          className="max-w-4xl text-4xl font-medium leading-[1.04] md:text-6xl lg:text-7xl"
        >
          Hiring for an AI product, automation or deployment role? <em>Write to me.</em>
        </h2>

        <a
          href={`mailto:${personalInfo.email}`}
          className="mt-12 inline-block break-all font-display text-3xl underline decoration-[#e2222f] decoration-2 underline-offset-8 transition-colors duration-200 hover:text-[#ff5a66] md:text-5xl"
        >
          {personalInfo.email}
        </a>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-paper/25 pt-8 text-sm sm:grid-cols-3">
          <div>
            <p className="mb-2 text-paper/60">Based in</p>
            <p>Berlin, Germany</p>
            <p>Full work permission in Germany</p>
            <p>Available now</p>
          </div>
          <div>
            <p className="mb-2 text-paper/60">Languages</p>
            <p>English, C1</p>
            <p>German, B1</p>
            <p>Turkish, native</p>
          </div>
          <div>
            <p className="mb-2 text-paper/60">Elsewhere</p>
            <ul>
              <li>
                <a href={personalInfo.linkedin} className="inline-block py-2.5 underline decoration-paper/40 underline-offset-4 hover:decoration-paper">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={personalInfo.github} className="inline-block py-2.5 underline decoration-paper/40 underline-offset-4 hover:decoration-paper">
                  GitHub
                </a>
              </li>
              <li>
                <a href={personalInfo.cvUrl} className="inline-block py-2.5 underline decoration-paper/40 underline-offset-4 hover:decoration-paper">
                  CV as PDF
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
