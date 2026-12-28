import Prompt from "@/components/Prompt";
import { intro, stats } from "@/lib/data";

export default function About() {
  return (
    <section id="about">
      <Prompt>Who are you, and what do you do?</Prompt>
      {intro.about.map((p) => (
        <div className="turn" key={p}>
          <p>{p}</p>
        </div>
      ))}
      <div className="turn plain">
        <div className="box">
          {stats.map((s) => (
            <div key={s.label}>
              <b>{s.num}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
