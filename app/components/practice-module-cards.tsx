import Link from 'next/link';

import type { LearningModule, PracticeSection } from '@/app/lib/practice/types';
import { getModuleSections } from '@/app/lib/practice/catalog';

type PracticeModuleCardsProps = {
  modules: LearningModule[];
  sections: PracticeSection[];
};

export function PracticeModuleCards({ modules, sections }: PracticeModuleCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {[...modules]
        .sort((a, b) => a.order - b.order)
        .map((module) => {
          const count = getModuleSections(sections, module.id).length;
          return (
            <Link
              key={module.id}
              href={`/modules/${module.slug}`}
              className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
            >
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-text)]">
                {module.kind === 'cefr' ? `Nivel ${module.level}` : 'Módulo profesional'}
              </span>
              <span className="mt-3 text-2xl font-semibold text-[var(--text-primary)]">{module.title}</span>
              <span className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{module.description}</span>
              <span className="mt-auto pt-5 text-sm text-[var(--text-muted)]">
                {count > 0 ? `${count} ${count === 1 ? 'sección' : 'secciones'}` : 'Próximamente'}
              </span>
            </Link>
          );
        })}
    </div>
  );
}
