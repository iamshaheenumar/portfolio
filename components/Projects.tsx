import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-[1200px] px-8 pb-24">
      <h2 className="mb-8 font-display text-[40px] font-semibold tracking-[-0.03em]">Things I build on my own time</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
        {projects.map((p) => (
          <div key={p.name} className="flex flex-col gap-3.5 rounded-[18px] border border-card bg-white p-7">
            <div className="font-mono text-xs uppercase tracking-[0.08em] text-muted">{p.kicker}</div>
            <h3 className="font-display text-[26px] font-semibold">{p.name}</h3>
            <p className="text-[15px] leading-relaxed text-body">{p.description}</p>
            {p.href ? (
              <a href={p.href} target="_blank" rel="noreferrer" className="mt-auto font-mono text-xs underline underline-offset-4 hover:text-accent">
                {p.stack} · View on GitHub
              </a>
            ) : (
              <div className="mt-auto font-mono text-xs text-muted">{p.stack}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
