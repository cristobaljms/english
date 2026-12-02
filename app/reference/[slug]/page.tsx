import Link from 'next/link';
import { notFound } from 'next/navigation';

import { AppHeader } from '@/app/components/app-header';
import { getReferenceBySlug, practiceContent } from '@/app/data/practice-content';
import { parseMarkdown } from '@/app/lib/markdown';

type ReferencePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return practiceContent.references.map((reference) => ({ slug: reference.slug }));
}

export default async function ReferencePage({ params }: ReferencePageProps) {
  const { slug } = await params;
  const reference = getReferenceBySlug(slug);
  if (!reference) notFound();
  const { html } = parseMarkdown(reference.content);

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-primary)]">
      <AppHeader />
      <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <Link href="/" className="text-sm font-semibold text-[var(--accent)]">
          ← Volver al catálogo
        </Link>
        <p className="mt-7 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-text)]">
          Referencia
        </p>
        <p className="mt-3 text-lg text-[var(--text-secondary)]">{reference.summary}</p>
        <article
          className="guide-article mt-7 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-9"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </main>
    </div>
  );
}
