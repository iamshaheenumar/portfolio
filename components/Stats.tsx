import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section className="mx-auto max-w-[1200px] px-8 pb-[88px]">
      <div className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="py-7 pr-6">
            <div className="font-display text-[44px] font-semibold tracking-[-0.03em]">{s.num}</div>
            <div className="mt-1 text-sm text-muted">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
