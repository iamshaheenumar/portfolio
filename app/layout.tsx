import type { Metadata } from "next";
import "./globals.css";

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
