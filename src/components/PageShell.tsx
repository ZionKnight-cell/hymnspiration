import type { ReactNode } from "react";

interface PageShellProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

/** Shared page frame: consistent heading, spacing and landmark structure. */
export function PageShell({ title, subtitle, children }: PageShellProps) {
  return (
    <>
      <header className="px-4 pt-6 pb-4">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {subtitle ? <p className="mt-1 text-sm text-ink-muted">{subtitle}</p> : null}
      </header>
      <main className="flex-1 px-4 pb-6">{children}</main>
    </>
  );
}
