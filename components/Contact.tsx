import { contact } from "@/lib/data";

const links = [
  { label: contact.email, href: `mailto:${contact.email}` },
  { label: "LinkedIn", href: contact.linkedin },
  { label: "GitHub", href: contact.github },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-ink text-paper">
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-12 px-8 pb-12 pt-24">
        <div className="min-w-0 flex-[999_1_520px]">
          <h2 className="mb-5 font-display text-[clamp(40px,5vw,64px)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Let&apos;s build something that ships.
          </h2>
          <p className="max-w-[560px] text-lg leading-relaxed text-[#C3C6CD]">
            Based in Dubai. Open to senior and lead frontend roles, product engineering and forward deployed or AI
            solutions work.
          </p>
        </div>
        <div className="flex flex-[1_1_280px] flex-col gap-3.5 text-[17px]">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel={l.href.startsWith("http") ? "noreferrer" : undefined}
              className="border-b border-night py-4 hover:text-[#8FA8FF]"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
