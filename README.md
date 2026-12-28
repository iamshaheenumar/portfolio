# Shaheen Umar — Portfolio

My portfolio, laid out as a coding agent's terminal session. Built with Next.js 14 and TypeScript.

## Tech Stack

- **Next.js 14** — App Router
- **TypeScript** — Type safety
- **Plain CSS** — One stylesheet with custom properties for the dark and light looks

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
shaheen-portfolio/
├── app/
│   ├── globals.css       # All styles
│   ├── layout.tsx        # Root layout, fonts and metadata
│   └── page.tsx          # Main page
├── components/
│   ├── Session.tsx       # Header, command line, questions and view switching
│   ├── Welcome.tsx       # Welcome box
│   ├── PixelName.tsx     # Pixel lettering
│   ├── About.tsx         # Intro and stats
│   ├── Work.tsx          # Jobs as added lines
│   ├── Projects.tsx      # Side projects
│   ├── Skills.tsx        # Toolbox squares
│   ├── Contact.tsx       # Contact prompt
│   └── ShortVersion.tsx  # The plain one-page view
├── lib/
│   ├── data.ts           # All portfolio content (edit here!)
│   └── session.ts        # Commands and prewritten answers
├── tsconfig.json
└── package.json
```

## Customization

Experience, skills, stats and contact info live in `lib/data.ts`. The answers to typed questions are prewritten in `lib/session.ts`, and no AI is called.

## Build for Production

```bash
npm run build
npm start
```
