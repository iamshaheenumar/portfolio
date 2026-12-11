export default function Footer() {
  return (
    <footer className="bg-ink">
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-8 pb-10 pt-6 font-mono text-xs text-dim">
        <span>© {new Date().getFullYear()} Shaheen Umar</span>
        <span>Senior Frontend Engineer · Dubai, UAE</span>
      </div>
    </footer>
  );
}
