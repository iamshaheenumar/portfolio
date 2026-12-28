import { contact, intro } from "@/lib/data";

/** Section ids double as commands: /work scrolls to #work. */
export const sections = ["work", "projects", "skills", "contact"] as const;

export const commands = [
  { name: "/work", hint: "Jobs and what I added in each" },
  { name: "/projects", hint: "Trace, Huddle and open source" },
  { name: "/skills", hint: "Tools I work with" },
  { name: "/contact", hint: "Email, LinkedIn, GitHub" },
  { name: "/compact", hint: "The short, plain version" },
  { name: "/theme", hint: "Switch between dark and light" },
  { name: "/clear", hint: "Clear your questions" },
  { name: "/help", hint: "List every command" },
];

/** Prewritten answers. The first pattern that matches wins, and no AI is called. */
const answers: { match: RegExp; lines: string[] }[] = [
  {
    match: /\b(ai|llm|llms|gpt|claude|machine|agent|agents)\b/,
    lines: [
      "Two places. At Clinch Tech I build AI-powered features into insurance workflows.",
      "On my own time I built Trace. An LLM works out a bank's statement format once, then saved rules read every statement after that.",
      "I also use Claude Code day to day, from design to deployment.",
    ],
  },
  {
    match: /\b(hire|hiring|available|availability|open|role|roles|job|looking|opportunit\w*)\b/,
    lines: [`Yes, I'm open to ${intro.lookingFor}.`, `The quickest way to reach me is ${contact.email}.`],
  },
  {
    match: /\b(lead|team|manage|mentor|junior|leadership)\b/,
    lines: [
      "I lead the frontend across 16 projects at Clinch Tech, and I lead the junior developers there.",
      "Before that I was an Associate Engineering Lead at YouGotAGift.",
    ],
  },
  {
    match: /\b(design system|component|components|storybook|ui|figma)\b/,
    lines: [
      "I designed the shared React component library at Clinch Tech, on Storybook 8, with releases through Changesets and GitHub Packages.",
    ],
  },
  {
    match: /\b(stack|tech|tools|react|next|nextjs|typescript|framework)\b/,
    lines: [
      "Day to day it's TypeScript, React 19 and Next.js, tested with Playwright and shipped through GitHub Actions to Linux servers.",
      "Type /skills for the full list.",
    ],
  },
  {
    match: /\b(where|location|based|dubai|remote|country)\b/,
    lines: ["I'm based in Dubai, UAE, and I work with teammates in India and Saudi Arabia."],
  },
  {
    match: /\b(trace|bank|statement|statements)\b/,
    lines: [
      "Trace reads bank statements. An LLM works out each bank's format once, then saved rules parse the rest at no ongoing cost.",
    ],
  },
  {
    match: /\b(huddle|expense|apple pay)\b/,
    lines: [
      "Huddle is the expense tracker I use every day. Apple Pay payments log themselves through an iPhone Wallet automation.",
    ],
  },
  {
    match: /\b(degree|education|study|studied|university|college)\b/,
    lines: [`I hold a ${intro.education}.`],
  },
  {
    match: /\b(experience|years|long|worked|work|career|background)\b/,
    lines: [
      "I've spent 8+ years building for the web, across insurance, gifting and government platforms.",
      "Type /work for each role.",
    ],
  },
  {
    match: /\b(hi|hello|hey|salam|yo)\b/,
    lines: ["Hello, and thanks for stopping by. Ask me about AI, leading a team, or what I'm looking for next."],
  },
];

export function answer(question: string): string[] {
  const q = question.toLowerCase();
  if (q === "/help") return commands.map((c) => `${c.name}  ${c.hint}`);
  if (q.startsWith("/")) return ["I don't have that command. Type / to see the ones I do have."];
  if (/^sudo\b/.test(q)) return [`Permission granted. Next step: ${contact.email}`];
  return (
    answers.find((a) => a.match.test(q))?.lines ?? [
      "I only keep a few short answers here, and that isn't one of them.",
      `Email me at ${contact.email} and I'll answer it myself.`,
    ]
  );
}
