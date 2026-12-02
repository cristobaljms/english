import Link from 'next/link';

import { ThemeToggle } from './theme-toggle';

export function AppHeader() {
  return (
    <header className="border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
          Fluent Engineer
        </Link>
        <nav aria-label="Navegación principal" className="ml-auto flex flex-wrap items-center gap-2">
          <Link
            href="/"
            className="rounded-full px-3 py-1.5 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
          >
            Práctica
          </Link>
          <Link
            href="/reference/guides/software-engineering"
            className="rounded-full px-3 py-1.5 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
          >
            Guías
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
