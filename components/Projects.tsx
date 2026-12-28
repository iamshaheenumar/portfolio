import Prompt from "@/components/Prompt";
import { projects } from "@/lib/data";

// A made-up curve in 8px blocks, only there to look like an area chart.
const chart = Array.from(
  { length: 36 },
  (_, i) => Math.round((38 + 22 * Math.sin(i / 4.1) + i * 0.95 + 9 * Math.sin(i / 1.9)) / 8) * 8,
);

export default function Projects() {
  return (
    <section id="projects">
      <Prompt note="what I build on my own time">/projects</Prompt>
      {projects.map((p) => (
        <div className="turn ok" key={p.name}>
          <h3 className="tool">
            {p.name} <span>({p.kind})</span>
          </h3>
          <div className="proj">
            <div>
              <p>{p.description}</p>
              <p className="tags">{p.stack}</p>
              {p.href && (
                <div className="links">
                  <a href={p.href} target="_blank" rel="noreferrer">
                    View on GitHub
                  </a>
                </div>
              )}
            </div>
            {p.steps.length > 0 ? (
              <ul className="steps">
                {p.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            ) : (
              <div className="chart" aria-hidden="true">
                {chart.map((height, i) => (
                  <i key={i} style={{ height }} />
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
