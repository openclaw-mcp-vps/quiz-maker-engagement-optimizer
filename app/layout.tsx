import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QuizOptimizer – Maximize Quiz Engagement",
  description: "Analyze quiz completion rates, find drop-off points, and A/B test question formats to boost learner engagement."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="82cbf960-ff69-4ce5-aba1-101da71e9782"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">{children}</body>
    </html>
  );
}
