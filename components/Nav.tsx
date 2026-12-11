const links = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
];

export default function Nav() {
  return (
    <header className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-8 py-7">
      <a href="#top" className="font-display text-xl font-bold tracking-tight">
        shaheen<span className="text-accent">.</span>umar
      </a>
      <nav className="flex flex-wrap items-center gap-7 text-[15px]">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="hover:text-accent">
            {l.label}
          </a>
        ))}
        <a href="#contact" className="rounded-full border border-ink px-[18px] py-2.5 hover:border-accent hover:text-accent">
          Get in touch
        </a>
      </nav>
    </header>
  );
}
