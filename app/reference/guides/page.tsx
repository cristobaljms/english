import Link from 'next/link';

import { guideManifest } from '@/app/data/guide-manifest';
import { guideModuleHref } from '@/app/lib/guide-routes';

export default function GuidesIndexPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-text)]">Guías de estudio</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">Elige un módulo</h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-[var(--text-secondary)] sm:text-lg">
        Cada módulo tiene su propia ruta con capítulos independientes. Abre el capítulo que estás practicando y revisa la
        teoría antes de responder los ejercicios.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {guideManifest.map((module) => (
          <Link
            key={module.id}
            href={guideModuleHref(module.id)}
            className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
          >
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-text)]">{module.title}</span>
            <span className="mt-3 text-lg font-semibold text-[var(--text-primary)]">{module.description}</span>
            <span className="mt-auto pt-5 text-sm text-[var(--text-muted)]">{module.chapters.length} capítulos</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
