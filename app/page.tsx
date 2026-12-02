import { AppHeader } from './components/app-header';
import { PracticeCatalog } from './components/practice-catalog';
import { practiceContent } from './data/practice-content';

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-primary)]">
      <AppHeader />
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <section className="mb-8 max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--accent-text)]">
            English for software professionals
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
            Practica el inglés que usas para construir software.
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--text-secondary)]">
            Sesiones B2–C1 sobre dailies, code reviews y arquitectura. Sin vidas, rachas ni ruido:
            responde, entiende el feedback y comprueba tu precisión.
          </p>
        </section>
        <PracticeCatalog sections={practiceContent.sections} topics={practiceContent.topics} />
      </main>
    </div>
  );
}
