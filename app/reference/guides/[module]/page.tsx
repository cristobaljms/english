import Link from 'next/link';
import { notFound } from 'next/navigation';

import { guideManifest } from '@/app/data/guide-manifest';
import { getGuideModule } from '@/app/lib/guide-content';
import { GUIDES_HOME_HREF, guideChapterHref } from '@/app/lib/guide-routes';

type GuideModulePageProps = {
  params: Promise<{ module: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guideManifest.map((learningModule) => ({ module: learningModule.id }));
}

export default async function GuideModulePage({ params }: GuideModulePageProps) {
  const { module: moduleId } = await params;
  const learningModule = getGuideModule(moduleId);
  if (!learningModule) notFound();

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <nav aria-label="Ruta de navegación" className="text-sm text-[var(--text-secondary)]">
        <Link href={GUIDES_HOME_HREF} className="font-semibold text-[var(--accent)]">
          Guías
        </Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page" className="text-[var(--text-primary)]">
          {learningModule.title}
        </span>
      </nav>

      <p className="mt-7 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-text)]">Módulo {learningModule.title}</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{learningModule.description}</h1>

      <ol className="mt-8 space-y-3">
        {learningModule.chapters.map((chapter, index) => (
          <li key={chapter.slug}>
            <Link
              href={guideChapterHref(learningModule.id, chapter.slug)}
              className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] text-sm font-semibold text-[var(--text-secondary)]">
                {index + 1}
              </span>
              <span className="font-semibold text-[var(--text-primary)]">{chapter.title}</span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
