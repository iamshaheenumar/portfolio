/** A line the visitor "typed": the heading of every part of the session. */
export default function Prompt({ children, note }: { children: React.ReactNode; note?: string }) {
  return (
    <h2 className="you">
      {children}
      {note && <span className="dim"> {note}</span>}
    </h2>
  );
}
