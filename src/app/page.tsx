import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-5xl flex-col px-6 sm:px-10">
      <header className="flex justify-end border-b py-4">
        <ThemeToggle />
      </header>
      <main className="grid flex-1 content-center justify-items-center gap-4 py-16 text-center">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
          Project Starter
        </h1>
        <p className="max-w-sm text-base leading-relaxed text-muted-foreground sm:text-lg">
          Next.js App Router with React, TypeScript, and Tailwind CSS.
        </p>
      </main>
    </div>
  );
}
