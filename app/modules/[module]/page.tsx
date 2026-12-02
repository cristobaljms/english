import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { AppHeader } from '@/app/components/app-header';
import { PracticeCatalog } from '@/app/components/practice-catalog';
import { practiceContent } from '@/app/data/practice-content';
import { getModuleSections, getModuleTopics } from '@/app/lib/practice/catalog';

type ModulePageProps = {
  params: Promise<{ module: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return practiceContent.modules.map((learningModule) => ({ module: learningModule.slug }));
}

function findModule(slug: string) {
  return practiceContent.modules.find((learningModule) => learningModule.slug === slug);
}

export async function generateMetadata({ params }: ModulePageProps): Promise<Metadata> {
  const { module: moduleSlug } = await params;
  const learningModule = findModule(moduleSlug);
  return learningModule
    ? { title: `${learningModule.title} | DevLingo`, description: learningModule.description }
    : {};
}

export default async function ModulePage({ params }: ModulePageProps) {
  const { module: moduleSlug } = await params;
  const learningModule = findModule(moduleSlug);
  if (!learningModule) notFound();

  const sections = getModuleSections(practiceContent.sections, learningModule.id);
  const topics = getModuleTopics(practiceContent.topics, sections);

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-primary)]">
      <AppHeader />
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <nav aria-label="Ruta de navegación" className="text-sm text-[var(--text-secondary)]">
          <Link href="/" className="font-semibold text-[var(--accent)]">
            Todos los módulos
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page" className="text-[var(--text-primary)]">
            {learningModule.title}
          </span>
        </nav>

        <section className="my-8 max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--accent-text)]">
            {learningModule.kind === 'cefr' ? `Nivel ${learningModule.level}` : 'Módulo profesional'}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{learningModule.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--text-secondary)]">{learningModule.description}</p>
        </section>

        {sections.length > 0 ? (
          <PracticeCatalog sections={sections} topics={topics} />
        ) : (
          <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] p-8 text-center">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">Próximamente</h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">Estamos preparando las secciones de este módulo.</p>
          </div>
        )}
      </main>
    </div>
  );
}
