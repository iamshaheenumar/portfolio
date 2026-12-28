import { contact, experiences, intro, projects, skills } from "@/lib/data";

const external = { target: "_blank", rel: "noreferrer" };

/** The same facts with no terminal: one plain page that also prints well. */
export default function ShortVersion() {
  return (
    <>
      <h1>Shaheen Umar</h1>
      <p className="role">Senior Frontend Engineer, Dubai</p>
      <p>{intro.short}</p>
      <div className="go">
        <a className="btn hot" href={`mailto:${contact.email}`}>
          Email me
        </a>
        <a className="btn" href={contact.linkedin} {...external}>
          LinkedIn
        </a>
        <a className="btn" href={contact.github} {...external}>
          GitHub
        </a>
      </div>

      <h2>Experience</h2>
      <dl>
        {experiences.map((job) => (
          <div key={job.company}>
            <dt>{job.period}</dt>
            <dd>
              <b>{job.company}</b>
              <br />
              {job.role}
              <br />
              <span className="dim">{job.added[0]}.</span>
            </dd>
          </div>
        ))}
      </dl>

      <h2>Projects</h2>
      <dl>
        {projects.map((p) => (
          <div key={p.name}>
            <dt>{p.name}</dt>
            <dd>{p.short}</dd>
          </div>
        ))}
      </dl>

      <h2>Skills</h2>
      <dl>
        {skills.map((s) => (
          <div key={s.name}>
            <dt>{s.name}</dt>
            <dd>{s.items.join(", ")}</dd>
          </div>
        ))}
      </dl>

      <h2>Education</h2>
      <p>{intro.education}</p>

      <h2>Looking for</h2>
      <p>
        {intro.lookingFor.charAt(0).toUpperCase() + intro.lookingFor.slice(1)}. {contact.email}
      </p>
    </>
  );
}
