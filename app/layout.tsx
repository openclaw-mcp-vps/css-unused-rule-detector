import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CSS Unused Rule Detector – Find Dead CSS Instantly",
  description: "Scan websites and codebases to identify unused CSS selectors, rules, and dead styles that can be safely removed. Save bandwidth and improve performance."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7a7e3f48-58b9-4b63-892e-83d91e57e2d0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
