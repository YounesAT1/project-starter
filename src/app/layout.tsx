import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Project Starter",
  description: "A minimal Next.js App Router starter.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
