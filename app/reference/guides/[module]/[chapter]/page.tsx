import Link from 'next/link';
import { notFound } from 'next/navigation';

import { GuideChapterNav } from '@/app/components/guide-chapter-nav';
import { guideManifest } from '@/app/data/guide-manifest';
import { practiceContent } from '@/app/data/practice-content';
import { findGuideChapter, loadGuideChapter } from '@/app/lib/guide-content';
import { getPracticeForChapter } from '@/app/lib/guide-links';
import { GUIDES_HOME_HREF, guideChapterHref, guideModuleHref } from '@/app/lib/guide-routes';

type GuideChapterPageProps = {
  params: Promise<{ module: string; chapter: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guideManifest.flatMap((module) =>
    module.chapters.map((chapter) => ({ module: module.id, chapter: chapter.slug })),
  );
}

export default async function GuideChapterPage({ params }: GuideChapterPageProps) {
  const { module: moduleId, chapter: chapterSlug } = await params;
  const found = findGuideChapter(moduleId, chapterSlug);
  if (!found) notFound();

  const { module, chapter } = found;
  const content = loadGuideChapter(moduleId, chapterSlug);
  const tocSections = content.sections.filter((section) => section.level === 2 || section.level === 3);
  const chapterIndex = module.chapters.indexOf(chapter);
  const previous = module.chapters[chapterIndex - 1];
  const next = module.chapters[chapterIndex + 1];
  const relatedPractice = getPracticeForChapter(
    practiceContent.sections,
    practiceContent.references,
    module.id,
    chapter.slug,
  );

  return (
    <div className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-6 sm:py-8 lg:px-8">
      <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-2 text-sm text-[var(--text-secondary)]">
        <Link href={GUIDES_HOME_HREF} className="font-semibold text-[var(--accent)]">
          Guías
        </Link>
        <span aria-hidden="true">/</span>
        <Link href={guideModuleHref(module.id)} className="font-semibold text-[var(--accent)]">
          {module.title}
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-[var(--text-primary)]">
          {chapter.title}
        </span>
      </nav>

      <div className="mt-5 grid min-w-0 gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start">
        <details className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 lg:hidden">
          <summary className="cursor-pointer text-sm font-semibold text-[var(--text-primary)]">
            Capítulos y contenido de este capítulo
          </summary>
          <div className="mt-4">
            <GuideChapterNav module={module} currentSlug={chapter.slug} sections={tocSections} />
          </div>
        </details>

        <aside className="hidden lg:sticky lg:top-6 lg:block lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <GuideChapterNav module={module} currentSlug={chapter.slug} sections={tocSections} />
          </div>
        </aside>

        <main className="min-w-0">
          <article
            className="guide-article min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[0_24px_70px_rgb(var(--shadow-rgb)/0.08)] sm:rounded-[1.75rem] sm:p-10"
            dangerouslySetInnerHTML={{ __html: content.html }}
          />

          {relatedPractice.length > 0 ? (
            <section aria-labelledby="related-practice" className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <h2 id="related-practice" className="text-lg font-semibold text-[var(--text-primary)]">
                Práctica relacionada
              </h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {relatedPractice.map((section) => (
                  <li key={section.id}>
                    <Link
                      href={`/practice/${section.slug}`}
                      className="block rounded-xl border border-[var(--border)] px-4 py-3 transition hover:border-[var(--accent)]"
                    >
                      <span className="block font-semibold text-[var(--text-primary)]">{section.title}</span>
                      <span className="mt-1 block text-sm text-[var(--text-secondary)]">{section.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <nav aria-label="Capítulos anterior y siguiente" className="mt-6 grid gap-3 sm:grid-cols-2">
            {previous ? (
              <Link
                href={guideChapterHref(module.id, previous.slug)}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 transition hover:border-[var(--accent)]"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">Anterior</span>
                <span className="mt-1 block font-semibold text-[var(--text-primary)]">{previous.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={guideChapterHref(module.id, next.slug)}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 text-left transition hover:border-[var(--accent)] sm:text-right"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">Siguiente</span>
                <span className="mt-1 block font-semibold text-[var(--text-primary)]">{next.title}</span>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </main>
      </div>
    </div>
  );
}
