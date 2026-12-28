import Prompt from "@/components/Prompt";
import { experiences } from "@/lib/data";

/** Each job reads as a code change: what was added, line by line. */
export default function Work() {
  return (
    <section id="work">
      <Prompt note="everything I've added since 2017">/work</Prompt>
      {experiences.map((job) => (
        <div className="turn ok" key={job.company}>
          <h3 className="tool">
            {job.company} <span>({job.period})</span>
          </h3>
          <p className="out">{job.role}</p>
          <ul className="diff">
            {job.added.map((line, i) => (
              <li key={line}>
                <i aria-hidden="true">{i + 1}</i>
                <i aria-hidden="true">+</i>
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <p className="tags">{job.tags}</p>
        </div>
      ))}
    </section>
  );
}
