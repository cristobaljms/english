'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

import { getSectionLevels, hasMixedLevels } from '@/app/lib/practice/catalog';
import type { PracticeSection, Topic } from '@/app/lib/practice/types';

type PracticeCatalogProps = {
  sections: PracticeSection[];
  topics: Topic[];
};

export function PracticeCatalog({ sections, topics }: PracticeCatalogProps) {
  const [level, setLevel] = useState('');
  const [topicId, setTopicId] = useState('');
  const topicsById = useMemo(() => new Map(topics.map((topic) => [topic.id, topic])), [topics]);
  const levels = useMemo(() => getSectionLevels(sections), [sections]);
  const showLevelFilter = hasMixedLevels(sections);
  const visibleSections = sections.filter(
    (section) => (!level || section.level === level) && (!topicId || section.topicId === topicId),
  );

  function clearFilters() {
    setLevel('');
    setTopicId('');
  }

  return (
    <section aria-labelledby="catalog-title">
      <div className="flex flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_20px_60px_rgb(var(--shadow-rgb)/0.08)] sm:rounded-[1.75rem] sm:p-7">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-text)]">
            Secciones del módulo
          </p>
          <h2 id="catalog-title" className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">
            Elige qué necesitas practicar
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2" aria-label="Filtros de secciones">
          {showLevelFilter ? (
            <label className="grid gap-2 text-sm font-medium text-[var(--text-secondary)]">
              Nivel
              <select
                value={level}
                onChange={(event) => setLevel(event.target.value)}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2.5 text-[var(--text-primary)]"
              >
                <option value="">Todos los niveles</option>
                {levels.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
          <label className="grid gap-2 text-sm font-medium text-[var(--text-secondary)]">
            Tópico
            <select
              value={topicId}
              onChange={(event) => setTopicId(event.target.value)}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2.5 text-[var(--text-primary)]"
            >
              <option value="">Todos los tópicos</option>
              {topics.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {topic.title}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {visibleSections.length > 0 ? (
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleSections.map((section) => {
            const topic = topicsById.get(section.topicId);
            return (
              <article
                key={section.id}
                className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_16px_40px_rgb(var(--shadow-rgb)/0.07)] transition hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
              >
                <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.12em]">
                  <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[var(--accent-text)]">
                    {section.level}
                  </span>
                  <span className="rounded-full bg-[var(--module-badge)] px-2.5 py-1 text-[var(--text-secondary)]">
                    {topic?.title}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-[var(--text-primary)]">{section.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[var(--text-secondary)]">
                  {section.description}
                </p>
                <p className="mt-5 text-sm text-[var(--text-muted)]">
                  {section.exerciseIds.length} ejercicios · {section.estimatedMinutes} min
                </p>
                <Link
                  href={`/practice/${section.slug}`}
                  className="mt-4 inline-flex justify-center rounded-xl bg-[var(--surface-contrast)] px-4 py-2.5 text-sm font-semibold text-[var(--text-inverse)] hover:bg-[var(--surface-contrast-soft)]"
                >
                  Ver sección
                </Link>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] p-8 text-center">
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">No hay secciones con esos filtros</h3>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">Prueba otra combinación o vuelve a ver todo.</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 rounded-xl border border-[var(--border-strong)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)]"
          >
            Limpiar filtros
          </button>
        </div>
      )}
    </section>
  );
}
