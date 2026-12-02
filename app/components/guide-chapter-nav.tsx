import Link from 'next/link';

import type { GuideModuleManifest } from '@/app/data/guide-manifest';
import type { Section } from '@/app/lib/markdown';
import { guideChapterHref } from '@/app/lib/guide-routes';

type GuideChapterNavProps = {
  module: GuideModuleManifest;
  currentSlug: string;
  sections: Section[];
};

function plainText(title: string): string {
  return title.replace(/[*`]/g, '').trim();
}

export function GuideChapterNav({ module, currentSlug, sections }: GuideChapterNavProps) {
  return (
    <div className="space-y-6">
      <nav aria-label={`Capítulos de ${module.title}`}>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">Capítulos</p>
        <ol className="mt-3 space-y-1">
          {module.chapters.map((chapter, index) => {
            const isCurrent = chapter.slug === currentSlug;
            return (
              <li key={chapter.slug}>
                <Link
                  href={guideChapterHref(module.id, chapter.slug)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`block rounded-xl px-3 py-2 text-sm leading-6 transition ${
                    isCurrent
                      ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent-text)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {index + 1}. {chapter.title}
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>

      {sections.length > 0 && (
        <nav aria-label="En este capítulo">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">En este capítulo</p>
          <ul className="mt-3 space-y-1">
            {sections.map((section) => (
              <li key={section.id} className={section.level === 3 ? 'pl-4' : undefined}>
                <a
                  href={`#${section.id}`}
                  className="block rounded-lg px-3 py-1.5 text-sm leading-6 text-[var(--text-secondary)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
                >
                  {plainText(section.title)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
