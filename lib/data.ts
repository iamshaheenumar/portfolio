export const intro = {
  headline: "I take products from first component to production.",
  lead: "Product-focused Senior Frontend Engineer in Dubai, building AI-powered features into the products I ship.",
  about: [
    "I'm Shaheen Umar, a product-focused engineer with 8+ years across insurance, gifting and government platforms.",
    "As a founding frontend engineer, I own the design system, the delivery pipeline and the servers behind them, and I'm now building AI-powered features into the products I ship.",
  ],
  short:
    "Product-focused engineer with 8+ years across insurance, gifting and government platforms. I take products from first component to production, and I'm now building AI-powered features into the products I ship.",
  education: "B.Tech in Computer Science",
  lookingFor: "senior and lead frontend roles, product engineering, and forward deployed or AI solutions work",
};

export const now = {
  title: "Now at Clinch Tech",
  points: [
    "Founding Frontend Engineer",
    "Lead across 16 client-facing projects",
    "AI-powered features in insurance workflows",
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
    company: "Clinch Tech",
    period: "Sep 2023 to present",
    role: "Senior Frontend Engineer, Founding Frontend Engineer",
    added: [
      "Built the frontend from scratch, and now lead it across 16 projects for insurance and health clients",
      "Designed the shared React component library, with Storybook 8, Vite library mode, SCSS Modules, Changesets and GitHub Packages",
      "Set up Playwright end-to-end testing",
      "Own deployment to production, dev and demo through GitHub Actions, Nginx and PM2",
      "Lead junior developers, and work with teammates in India and Saudi Arabia",
      "Run the company's GitHub organization",
      "Build AI-powered features into our products",
    ],
    tags: "Next.js, React 19, TypeScript, design systems, LLM features",
  },
  {
    company: "YouGotAGift",
    period: "Feb 2022 to Feb 2024",
    role: "Associate Engineering Lead, Senior Frontend Engineer",
    added: [
      "Led frontend projects on a B2B rewards platform making $1M+ a month for 2,500+ corporate clients",
      "Worked on a multi-brand white-label gift card platform",
      "Built bulk gift card disbursal",
      "Built unit testing pipelines, and production monitoring with Sentry",
    ],
    tags: "Next.js, AngularJS, GraphQL, Redux Toolkit, Jest, Sentry",
  },
  {
    company: "Times World Information Technology",
    period: "Mar 2019 to Feb 2022",
    role: "Frontend Developer",
    added: [
      "Built bespoke D3.js data visualizations and progressive web apps",
      "Built a document management platform with complex editing for Dubai Government departments",
    ],
    tags: "React, D3.js, PWA",
  },
  {
    company: "UL Technology Solutions",
    period: "Apr 2017 to Mar 2019",
    role: "Associate Software Engineer",
    added: [
      "Worked in a 20+ person team on an online bus booking platform serving 10,000+ concurrent users",
      "Adopted React early, and mentored junior developers",
      "Shipped PWA push notifications",
    ],
    tags: "React, PWA, high traffic",
  },
];

export type Project = {
  name: string;
  kind: string;
  description: string;
  short: string;
  stack: string;
  href: string | null;
  /** Shown as a ticked checklist. Leave empty to show the block chart instead. */
  steps: string[];
};

export const projects: Project[] = [
  {
    name: "Trace",
    kind: "personal finance, AI",
    description:
      "Reads bank statements without paying for AI every time. Once it knows how a bank lays out its statements, parsing the next one costs nothing.",
    short: "Reads bank statements, using AI once per bank",
    stack: "Next.js, Supabase, LLMs, Playwright",
    href: null,
    steps: [
      "An LLM works out each bank's format once",
      "The rules it finds are saved",
      "Saved rules parse every statement after that",
    ],
  },
  {
    name: "Huddle",
    kind: "expense tracker, PWA",
    description: "The expense tracker I use every day. Apple Pay payments log themselves.",
    short: "Expense tracker that logs Apple Pay payments by itself",
    stack: "Next.js, Supabase",
    href: "https://github.com/iamshaheenumar/huddle-web-app",
    steps: [
      "I pay with Apple Pay",
      "An iPhone Wallet automation picks it up",
      "Huddle logs it, with per-user keys kept in a vault",
    ],
  },
  {
    name: "React D3 responsive chart",
    kind: "open source",
    description: "A responsive curved area chart built with React and D3 that redraws cleanly at any screen size.",
    short: "Open source responsive area chart",
    stack: "React, D3.js, styled-components",
    href: "https://github.com/iamshaheenumar/react-d3-responsive-chart",
    steps: [],
  },
];

export const skills = [
  {
    name: "Frameworks",
    items: ["TypeScript", "React 19", "Next.js App Router", "Server Components", "Vue", "Angular"],
  },
  {
    name: "Design systems and UI",
    items: ["Storybook", "design tokens", "Figma to code", "Tailwind", "shadcn/ui", "SCSS Modules", "accessibility"],
  },
  {
    name: "Data and state",
    items: ["GraphQL", "REST", "WebSockets", "SSE", "React Query", "Redux Toolkit", "Zustand", "D3.js"],
  },
  {
    name: "Testing and quality",
    items: ["Playwright", "Cypress", "Jest", "React Testing Library", "TDD", "Sentry", "Core Web Vitals"],
  },
  {
    name: "Delivery and infrastructure",
    items: ["GitHub Actions", "Jenkins", "Vercel", "AWS S3", "CloudFront", "Linux", "Nginx", "PM2", "Turborepo"],
  },
  {
    name: "Backend and AI",
    items: [
      "Node.js APIs",
      "Next.js server actions",
      "Supabase",
      "Postgres",
      "OAuth and OIDC",
      "LLM features",
      "Claude Code",
    ],
  },
];

export const contact = {
  email: "iamshaheenumar@gmail.com",
  linkedin: "https://www.linkedin.com/in/shaheenumar",
  github: "https://github.com/iamshaheenumar",
  location: "Dubai, UAE",
};
