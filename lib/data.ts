export const now = {
  title: "Founding Frontend Engineer at Clinch Tech",
  points: [
    "Frontend lead across 16 client-facing projects",
    "Shared React design system on Storybook",
    "CI/CD and Linux production infrastructure",
    "AI-powered features inside insurance workflows",
  ],
};

export const stats = [
  { num: "8+", label: "years building for the web" },
  { num: "16", label: "frontend projects I lead at Clinch" },
  { num: "$1M+", label: "monthly revenue on a B2B platform I helped build" },
  { num: "2,500+", label: "corporate clients on that platform" },
];

export const experiences = [
  {
    period: "Sep 2023 to present",
    company: "Clinch Tech",
    role: "Senior Frontend Engineer · Founding Frontend Engineer",
    description:
      "Built the frontend from scratch and now lead it across 16 projects for insurance and health clients. I designed the shared React component library (Vite library mode, Storybook 8, SCSS Modules, Changesets, GitHub Packages), set up Playwright end-to-end testing, and own deployment to production, dev and demo through GitHub Actions, Nginx and PM2. I lead junior developers, work with teammates in India and Saudi Arabia, run the company's GitHub organization, and build AI-powered features into our products.",
    tags: ["Next.js", "React 19", "TypeScript", "Design systems", "GitHub Actions", "Playwright", "LLM features"],
  },
  {
    period: "Feb 2022 to Feb 2024",
    company: "YouGotAGift",
    role: "Associate Engineering Lead · Senior Frontend Engineer",
    description:
      "Led frontend projects on a B2B rewards platform making $1M+ a month for 2,500+ corporate clients, including a multi-brand white-label gift card platform. Built bulk gift card disbursal, unit testing pipelines and production monitoring with Sentry.",
    tags: ["Next.js", "AngularJS", "GraphQL", "Redux Toolkit", "Jest", "Sentry"],
  },
  {
    period: "Mar 2019 to Feb 2022",
    company: "Times World Information Technology",
    role: "Frontend Developer",
    description:
      "Built bespoke D3.js data visualizations, progressive web apps, and a document management platform with complex editing for Dubai Government departments.",
    tags: ["React", "D3.js", "PWA", "Government"],
  },
  {
    period: "Apr 2017 to Mar 2019",
    company: "UL Technology Solutions",
    role: "Associate Software Engineer",
    description:
      "One of a 20+ person team on an online bus booking platform serving 10,000+ concurrent users. Adopted React early, mentored junior developers and shipped PWA push notifications.",
    tags: ["React", "PWA", "High traffic"],
  },
];

export const projects = [
  {
    kicker: "Personal finance · AI",
    name: "Trace",
    description:
      "Reads bank statements with a two-step pipeline: an LLM works out each bank's format once, then saved regex rules parse every statement after that at no ongoing cost.",
    stack: "Next.js · Supabase · LLMs · Playwright",
    href: null as string | null,
  },
  {
    kicker: "Expense tracker · PWA",
    name: "Huddle",
    description:
      "The expense tracker I use every day. Apple Pay payments log themselves through an iPhone Wallet automation, with per-user keys kept in a vault.",
    stack: "Next.js · Supabase",
    href: "https://github.com/iamshaheenumar/huddle-web-app",
  },
  {
    kicker: "Open source · Data viz",
    name: "React D3 responsive chart",
    description:
      "A responsive curved area chart built with React and D3 that redraws cleanly at any screen size.",
    stack: "React · D3.js · styled-components",
    href: "https://github.com/iamshaheenumar/react-d3-responsive-chart",
  },
];

export const skills = [
  { name: "Frameworks", items: "TypeScript, React 19, Next.js App Router and Server Components, Vue, Angular" },
  { name: "Design systems and UI", items: "Storybook, design tokens, Figma to code, Tailwind, shadcn/ui, SCSS Modules, accessibility" },
  { name: "Data and state", items: "GraphQL, REST, WebSockets and SSE, React Query, Redux Toolkit, Zustand, D3.js" },
  { name: "Testing and quality", items: "Playwright, Cypress, Jest, React Testing Library, TDD, Sentry, Core Web Vitals" },
  { name: "Delivery and infrastructure", items: "GitHub Actions, Jenkins, Vercel, AWS S3 and CloudFront, Linux with Nginx and PM2, Turborepo" },
  { name: "Backend and AI", items: "Node.js APIs, Next.js server actions, Supabase and Postgres, OAuth and OIDC, LLM features, Claude Code" },
];

export const contact = {
  email: "iamshaheenumar@gmail.com",
  linkedin: "https://www.linkedin.com/in/shaheenumar",
  github: "https://github.com/iamshaheenumar",
  location: "Dubai, UAE",
};
