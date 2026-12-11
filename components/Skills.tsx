import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-[1200px] px-8 pb-24">
      <h2 className="mb-8 font-display text-[40px] font-semibold tracking-[-0.03em]">What I work with</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-px overflow-hidden rounded-[18px] border border-line bg-line">
        {skills.map((s) => (
          <div key={s.name} className="bg-paper p-[26px]">
            <h3 className="mb-2.5 text-[15px] font-semibold">{s.name}</h3>
            <p className="text-[15px] leading-relaxed text-body">{s.items}</p>
          </div>
        ))}
      </div>
      <p className="mt-7 text-[15px] text-muted">Education: B.Tech in Computer Science</p>
    </section>
  );
}
