"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { contact } from "@/lib/data";
import { answer, commands, sections } from "@/lib/session";

type Entry = { id: number; question: string; lines: string[]; done: boolean };

const FRAMES = ["\u00b7", "\u2722", "\u2736", "\u273b", "\u273d", "\u273b", "\u2736", "\u2722"];
const VERBS = ["Shipping", "Refactoring", "Rendering", "Hydrating", "Compiling"];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Spinner({ verb }: { verb: string }) {
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    if (calm()) return;
    const timer = setInterval(() => setFrame((f) => (f + 1) % FRAMES.length), 110);
    return () => clearInterval(timer);
  }, []);
  return (
    <p className="spin" aria-hidden="true">
      <span>{FRAMES[frame]}</span>
      {verb}...
    </p>
  );
}

/** The page around the content: header, visitor questions, and the command line. */
export default function Session({ children, short }: { children: ReactNode; short: ReactNode }) {
  const [isShort, setIsShort] = useState(false);
  const [log, setLog] = useState<Entry[]>([]);
  const [text, setText] = useState("");
  const [selected, setSelected] = useState(0);
  const [current, setCurrent] = useState("");
  const [read, setRead] = useState(0);

  const input = useRef<HTMLInputElement>(null);
  const dock = useRef<HTMLDivElement>(null);
  const jumpTo = useRef<string | null>(null);
  const switched = useRef(false);
  const nextId = useRef(0);
  const busy = useRef(false);

  const typed = text.trim().toLowerCase();
  const menu = typed.startsWith("/") ? commands.filter((c) => c.name.startsWith(typed)) : [];

  // Reading progress, and which command the visitor is looking at.
  const measure = useCallback(() => {
    const room = document.documentElement.scrollHeight - window.innerHeight;
    setRead(room > 4 ? Math.max(0, Math.min(100, Math.round((window.scrollY / room) * 100))) : 100);
    let seen = "";
    for (const id of sections) {
      const box = document.getElementById(id)?.getBoundingClientRect();
      if (box && box.height > 0 && box.top < window.innerHeight * 0.45) seen = id;
    }
    setCurrent(seen);
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  // iOS draws its keyboard over the page, so lift the command line above it.
  useEffect(() => {
    const view = window.visualViewport;
    const field = input.current;
    if (!view || !field) return;
    const lift = () => {
      const typing = document.activeElement === field && view.scale === 1;
      const covered = typing ? Math.max(0, window.innerHeight - view.height - view.offsetTop) : 0;
      if (dock.current) dock.current.style.transform = covered > 1 ? `translateY(${-covered}px)` : "";
    };
    view.addEventListener("resize", lift);
    view.addEventListener("scroll", lift);
    field.addEventListener("blur", lift);
    return () => {
      view.removeEventListener("resize", lift);
      view.removeEventListener("scroll", lift);
      field.removeEventListener("blur", lift);
    };
  }, []);

  const jump = useCallback((id: string) => {
    const section = document.getElementById(id);
    const heading = section?.querySelector(".you");
    section?.scrollIntoView();
    heading?.classList.add("lit");
    setTimeout(() => heading?.classList.remove("lit"), 1400);
  }, []);

  // After switching views, go to the section that was asked for, or to the top.
  useEffect(() => {
    if (!switched.current) return;
    switched.current = false;
    if (jumpTo.current) jump(jumpTo.current);
    else window.scrollTo({ top: 0, behavior: "instant" });
    jumpTo.current = null;
    measure();
  }, [isShort, jump, measure]);

  // Keep a new answer in view while it arrives.
  useEffect(() => {
    if (log.length) window.scrollTo({ top: document.documentElement.scrollHeight });
  }, [log]);

  function show(short: boolean) {
    if (short === isShort) return;
    switched.current = true;
    setIsShort(short);
  }

  async function ask(question: string) {
    busy.current = true;
    const id = nextId.current++;
    const lines = answer(question);
    const reveal = (count: number) =>
      setLog((l) =>
        l.map((e) => (e.id === id ? { ...e, lines: lines.slice(0, count), done: count >= lines.length } : e)),
      );

    setLog((l) => [...l, { id, question, lines: [], done: false }]);
    if (calm()) {
      reveal(lines.length);
    } else {
      await wait(750);
      for (let i = 1; i <= lines.length; i++) {
        reveal(i);
        if (i < lines.length) await wait(380);
      }
    }
    busy.current = false;
  }

  function toggleLook() {
    const root = document.documentElement;
    const look = root.dataset.look === "light" ? "dark" : "light";
    root.dataset.look = look;
    try {
      localStorage.look = look;
    } catch {
      // Private browsing: the choice just isn't remembered.
    }
  }

  function run(raw: string) {
    const command = raw.trim();
    const key = command.toLowerCase();
    if (!command || busy.current) return;
    if (key === "/theme") return toggleLook();
    if (key === "/compact") return show(!isShort);

    const section = sections.find((id) => key === `/${id}`);
    if (section) {
      if (!isShort) return jump(section);
      jumpTo.current = section;
      return show(false);
    }
    show(false);
    if (key === "/clear") {
      setLog([]);
      return window.scrollTo({ top: 0 });
    }
    void ask(command);
  }

  function send(value: string) {
    if (busy.current) return;
    setText("");
    setSelected(0);
    // Put the phone keyboard away so the answer is visible.
    if (window.matchMedia("(pointer: coarse)").matches) input.current?.blur();
    run(value);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(menu[selected]?.name ?? text);
  }

  function onKeyDown(e: KeyboardEvent) {
    if (!menu.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((s) => (s + (e.key === "ArrowDown" ? 1 : -1) + menu.length) % menu.length);
    } else if (e.key === "Escape") {
      setText("");
    }
  }

  return (
    <>
      <header className="wrap">
        <a href="#top" className="brand">
          shaheen-umar
        </a>
        <nav aria-label="Quick links">
          <button type="button" onClick={() => show(!isShort)}>
            {isShort ? "Full session" : "Short version"}
          </button>
          <a href={`mailto:${contact.email}`}>Email</a>
        </nav>
      </header>

      <main className="wrap" id="top">
        <div hidden={isShort}>
          {children}
          <div aria-live="polite">
            {log.map((entry) => (
              <div key={entry.id}>
                <h2 className="you">{entry.question}</h2>
                {entry.lines.map((line) => (
                  <div className="turn" key={line}>
                    <p>{line}</p>
                  </div>
                ))}
                {!entry.done && <Spinner verb={VERBS[entry.id % VERBS.length]} />}
              </div>
            ))}
          </div>
        </div>
        <article className="short" hidden={!isShort}>
          {short}
        </article>
      </main>

      <div className={isShort ? "dock s" : "dock"} ref={dock}>
        <div className="wrap">
          <div className="tabs" role="group" aria-label="Commands" hidden={isShort}>
            {commands.slice(0, 6).map((c) => (
              <button key={c.name} type="button" aria-current={c.name === `/${current}`} onClick={() => run(c.name)}>
                {c.name}
              </button>
            ))}
          </div>
          <form onSubmit={onSubmit} autoComplete="off">
            <ul className="menu" id="menu" role="listbox" aria-label="Commands" hidden={!menu.length}>
              {menu.map((c, i) => (
                <li
                  key={c.name}
                  id={`command-${i}`}
                  role="option"
                  aria-selected={i === selected}
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={() => send(c.name)}
                >
                  <b>{c.name}</b>
                  <span>{c.hint}</span>
                </li>
              ))}
            </ul>
            <span aria-hidden="true">&gt;</span>
            <input
              ref={input}
              type="text"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setSelected(0);
              }}
              onKeyDown={onKeyDown}
              role="combobox"
              aria-expanded={menu.length > 0}
              aria-controls="menu"
              aria-autocomplete="list"
              aria-activedescendant={menu.length ? `command-${selected}` : undefined}
              aria-label="Type a command or a question"
              placeholder='Try "what have you built with AI?"'
              enterKeyHint="send"
              autoCapitalize="off"
              spellCheck={false}
            />
            <button type="submit">Enter</button>
          </form>
          <div className="stat">
            <button type="button" onClick={() => show(!isShort)}>
              {isShort ? "Back to the full session" : "Switch to the short version"}
            </button>
            <span>{read}% read</span>
          </div>
        </div>
      </div>
    </>
  );
}
