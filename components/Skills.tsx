"use client";

import { useState, type CSSProperties } from "react";
import Prompt from "@/components/Prompt";
import { intro, skills } from "@/lib/data";

const total = skills.reduce((n, s) => n + s.items.length, 0);
const color = (i: number) => ({ "--k": `var(--c${i})` }) as CSSProperties;

/** One square per tool. Pointing at or pressing a group lights up its squares. */
export default function Skills() {
  const [held, setHeld] = useState<number | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const lit = over ?? held;

  return (
    <section id="skills">
      <Prompt note="what I work with">/skills</Prompt>
      <div className="turn ok">
        <h3 className="tool">
          Toolbox <span>({total} tools, one square each)</span>
        </h3>
        <div className="ctx">
          <div className={lit === null ? "cells" : "cells pick"} aria-hidden="true">
            {skills.flatMap((s, i) =>
              s.items.map((item) => (
                <i key={`${i}-${item}`} title={item} className={lit === i ? "on" : undefined} style={color(i)} />
              )),
            )}
          </div>
          <div className="key">
            {skills.map((s, i) => (
              <button
                key={s.name}
                type="button"
                aria-pressed={held === i}
                style={color(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setOver(i)}
                onPointerLeave={() => setOver(null)}
                onClick={() => setHeld(held === i ? null : i)}
              >
                <b>{s.name}</b>
                <span>{s.items.join(", ")}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="turn">
        <p>I also hold a {intro.education}.</p>
      </div>
    </section>
  );
}
