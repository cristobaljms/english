import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { AppHeader } from '@/app/components/app-header';
import { PracticeRunner } from '@/app/components/practice-runner';
import { getSectionBySlug, practiceContent } from '@/app/data/practice-content';

type PracticePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return practiceContent.sections.map((section) => ({ slug: section.slug }));
}

export async function generateMetadata({ params }: PracticePageProps): Promise<Metadata> {
  const { slug } = await params;
  const section = getSectionBySlug(slug);
  return section
    ? { title: `${section.title} | Fluent Engineer`, description: section.description }
    : {};
}

export default async function PracticePage({ params }: PracticePageProps) {
  const { slug } = await params;
  const section = getSectionBySlug(slug);
  if (!section) notFound();
  const topic = practiceContent.topics.find((candidate) => candidate.id === section.topicId);
  const exercises = section.exerciseIds.map((id) => {
    const exercise = practiceContent.exercises.find((candidate) => candidate.id === id);
    if (!exercise) throw new Error(`Missing exercise "${id}"`);
    return exercise;
  });
  const references = section.referenceIds.map((id) => {
    const reference = practiceContent.references.find((candidate) => candidate.id === id);
    if (!reference) throw new Error(`Missing reference "${id}"`);
    return reference;
  });

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-primary)]">
      <AppHeader />
      <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <Link href="/" className="text-sm font-semibold text-[var(--accent)]">
          ← Volver al catálogo
        </Link>
        <div className="mb-7 mt-6">
          <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
            <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-[var(--accent-text)]">
              {section.level}
            </span>
            <span className="rounded-full bg-[var(--module-badge)] px-3 py-1 text-[var(--text-secondary)]">
              {topic?.title}
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">{section.title}</h1>
          <p className="mt-4 text-lg leading-8 text-[var(--text-secondary)]">{section.description}</p>
          <p className="mt-3 text-sm text-[var(--text-muted)]">
            {exercises.length} ejercicios · {section.estimatedMinutes} minutos
          </p>
        </div>
        <PracticeRunner section={section} exercises={exercises} references={references} />
      </main>
    </div>
  );
}
