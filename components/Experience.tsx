import { experiences } from "@/lib/data";

export default function Experience() {
  return (
    <section id="work" className="mx-auto max-w-[1200px] px-8 pb-24">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-display text-[40px] font-semibold tracking-[-0.03em]">Experience</h2>
        <span className="font-mono text-[13px] text-muted">2017 to now</span>
      </div>
      <div className="border-b border-line">
        {experiences.map((exp) => (
          <article key={exp.company} className="flex flex-wrap gap-x-10 gap-y-3 border-t border-line py-8">
            <div className="flex-[1_1_200px] pt-1.5 font-mono text-[13px] text-muted">{exp.period}</div>
            <div className="min-w-0 flex-[999_1_560px]">
              <h3 className="mb-1 font-display text-2xl font-semibold">{exp.company}</h3>
              <div className="mb-3.5 font-medium text-accent">{exp.role}</div>
              <p className="mb-4 leading-[1.65] text-body">{exp.description}</p>
              <ul className="flex flex-wrap gap-2 font-mono text-xs">
                {exp.tags.map((t) => (
                  <li key={t} className="rounded-md border border-chip px-2.5 py-1.5">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
