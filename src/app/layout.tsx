import type { Metadata } from "next";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  title: "Project Starter",
  description: "A minimal Next.js App Router starter.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <SpeedInsights />
      <body className="antialiased">{children}</body>
    </html>
  );
}
