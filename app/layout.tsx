import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const description =
  "Product-focused Senior Frontend Engineer in Dubai with 8+ years across insurance, gifting and government platforms. Design systems, delivery pipelines and AI-powered product features.";

export const metadata: Metadata = {
  title: "Shaheen Umar | Senior Frontend Engineer",
  description,
  keywords: ["Frontend Engineer", "React", "Next.js", "TypeScript", "Design systems", "AI", "Dubai", "UAE"],
  openGraph: {
    title: "Shaheen Umar | Senior Frontend Engineer",
    description,
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a1918",
  interactiveWidget: "resizes-content",
};

// Runs before first paint, so a saved light theme doesn't flash dark.
const restoreLook = `try{if(localStorage.look==="light")document.documentElement.dataset.look="light"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${mono.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreLook }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
