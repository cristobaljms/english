import Link from 'next/link';

import type { GuideChapter, Section } from '../lib/markdown';
import { ThemeToggle } from './theme-toggle';

type GuideLink = {
  href: string;
  label: string;
};

type GuidePageProps = {
  title: string;
  subtitle: string;
  eyebrow: string;
  html: string;
  chapters: GuideChapter[];
  mainSections: Section[];
  navLinks: GuideLink[];
};

export function GuidePage({
  title,
  subtitle,
  eyebrow,
  html,
  chapters,
  mainSections,
  navLinks,
}: GuidePageProps) {
  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--page-bg)] text-[var(--text-primary)] transition-colors duration-300">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-3 py-3 sm:gap-8 sm:px-6 sm:py-6 lg:px-8 lg:py-10">
        <header className="rounded-2xl border border-[var(--border-accent)] bg-[var(--surface)] p-4 shadow-[0_20px_80px_rgb(var(--shadow-rgb)/0.12)] backdrop-blur sm:rounded-[2rem] sm:p-8">
          <div className="grid grid-cols-[1fr_auto] items-start gap-3 text-sm sm:flex sm:flex-wrap sm:items-center">
            <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-semibold uppercase tracking-[0.2em] text-[var(--accent-text)]">
              {eyebrow}
            </span>
            <div className="col-span-2 row-start-2 flex flex-wrap gap-2 sm:contents">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1 text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="col-start-2 row-start-1 ml-auto sm:col-auto sm:row-auto">
              <ThemeToggle />
            </div>
          </div>

          <div className="mt-5 sm:mt-6">
            <h1 className="max-w-4xl text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              {title}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-[var(--text-secondary)] sm:mt-4 sm:text-lg sm:leading-8">
              {subtitle}
            </p>
          </div>
        </header>

        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5 sm:gap-8 lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start">
          <aside className="lg:sticky lg:top-6">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[0_20px_60px_rgb(var(--shadow-rgb)/0.08)] backdrop-blur sm:rounded-[1.75rem] sm:p-5 lg:max-h-[calc(100vh-3rem)] lg:overflow-hidden">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    Ruta de estudio
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">Modulos</h2>
                </div>
                <span className="rounded-full bg-[var(--module-badge)] px-3 py-1 text-sm font-medium text-[var(--text-secondary)]">
                  {chapters.length}
                </span>
              </div>

              <div className="mt-4 flex snap-x items-start gap-3 overflow-x-auto pr-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-5 lg:block lg:max-h-[calc(100vh-11rem)] lg:space-y-3 lg:overflow-y-auto lg:pb-0 lg:pr-2">
                {chapters.map((chapter, index) => (
                  <a
                    key={chapter.id}
                    href={`#${chapter.id}`}
                    className="block min-w-[min(78vw,18rem)] snap-start rounded-[1.25rem] border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-4 transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] lg:min-w-0"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-sm font-semibold text-[var(--text-secondary)] shadow-sm">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold leading-6 text-[var(--text-primary)]">{chapter.title}</p>
                        <p className="mt-1 line-clamp-2 text-sm leading-6 text-[var(--text-secondary)] lg:line-clamp-none">
                          {chapter.preview}
                        </p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </aside>

          <main className="min-w-0 space-y-5 sm:space-y-6">
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[0_20px_60px_rgb(var(--shadow-rgb)/0.08)] backdrop-blur sm:rounded-[1.75rem] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    Vista general
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">Bloques principales</h2>
                </div>
                <p className="max-w-2xl text-sm leading-7 text-[var(--text-secondary)]">
                  Recorre primero estos bloques para saber donde encaja cada tema antes de memorizar reglas y ejemplos.
                </p>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {mainSections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="rounded-[1.25rem] border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-4 text-sm font-medium leading-6 text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)]"
                  >
                    {section.title}
                  </a>
                ))}
              </div>
            </section>

            <article
              className="guide-article min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[0_24px_70px_rgb(var(--shadow-rgb)/0.08)] sm:rounded-[1.75rem] sm:p-10"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </main>
        </div>
      </div>
    </div>
  );
}