import { now } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" className="mx-auto flex max-w-[1200px] flex-wrap items-end gap-12 px-8 pb-14 pt-16 md:pt-[72px]">
      <div className="min-w-0 flex-[999_1_560px]">
        <div className="mb-7 flex items-center gap-2.5 font-mono text-[13px] uppercase tracking-[0.08em] text-muted">
          <span className="h-2 w-2 rounded-full bg-accent" />
          Senior Frontend Engineer · Dubai, UAE
        </div>
        <h1 className="mb-7 font-display text-[clamp(44px,7vw,92px)] font-semibold leading-[0.98] tracking-[-0.035em]">
          I take products from first component to production.
        </h1>
        <p className="mb-9 max-w-[640px] text-[19px] leading-relaxed text-body">
          I&apos;m Shaheen Umar, a product-focused engineer with 8+ years across insurance, gifting and
          government platforms. As a founding frontend engineer, I own the design system, the delivery
          pipeline and the servers behind them, and I&apos;m now building AI-powered features into the
          products I ship.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#contact" className="rounded-full bg-accent px-[26px] py-[15px] text-[15px] font-medium text-white hover:bg-[#2148E0]">
            Get in touch
          </a>
          <a href="#work" className="rounded-full border border-chip px-[26px] py-[15px] text-[15px] font-medium hover:border-ink">
            See my work
          </a>
        </div>
      </div>
      <aside className="flex flex-[1_1_320px] flex-col gap-[18px] rounded-[20px] bg-ink p-7 text-paper">
        <div className="font-mono text-xs uppercase tracking-[0.1em] text-dim">Now</div>
        <div className="font-display text-2xl font-semibold leading-tight">{now.title}</div>
        <ul className="list-disc space-y-0.5 pl-[18px] text-[15px] leading-relaxed text-[#D5D7DC]">
          {now.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </aside>
    </section>
  );
}
