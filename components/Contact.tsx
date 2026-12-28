import CopyEmail from "@/components/CopyEmail";
import Prompt from "@/components/Prompt";
import { contact, intro } from "@/lib/data";

const shown = (url: string) => url.replace(/^https:\/\/(www\.linkedin\.com\/)?/, "");

export default function Contact() {
  return (
    <section id="contact">
      <Prompt>/contact</Prompt>
      <div className="perm">
        <b>Do you want to build something that ships?</b>
        <p>I&apos;m based in Dubai, and open to {intro.lookingFor}.</p>
        <ol>
          <li>
            <a href={`mailto:${contact.email}`}>
              1. Yes, email me <span>{contact.email}</span>
            </a>
            <CopyEmail email={contact.email} />
          </li>
          <li>
            <a href={contact.linkedin} target="_blank" rel="noreferrer">
              2. Yes, on LinkedIn <span>{shown(contact.linkedin)}</span>
            </a>
          </li>
          <li>
            <a href={contact.github} target="_blank" rel="noreferrer">
              3. Show me the code first <span>{shown(contact.github)}</span>
            </a>
          </li>
          <li>
            <a href="#top">4. Not yet, take me back to the top</a>
          </li>
        </ol>
      </div>
    </section>
  );
}
