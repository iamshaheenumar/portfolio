import PixelName from "@/components/PixelName";
import { intro, now } from "@/lib/data";

export default function Welcome() {
  return (
    <section className="hello" aria-label="Introduction">
      <span className="cap">Welcome to my portfolio</span>
      <PixelName />
      <div className="cols">
        <div>
          <h1>{intro.headline}</h1>
          <p className="lead">{intro.lead}</p>
          <div className="go">
            <a className="btn hot" href="#contact">
              Get in touch
            </a>
            <a className="btn" href="#work">
              See my work
            </a>
          </div>
        </div>
        <div className="side">
          <h3>{now.title}</h3>
          <ul>
            {now.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <h3>Getting around</h3>
          <ul className="dim">
            <li>Scroll to read it all, tap a command below, or type a question.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
