import { AppHeader } from './components/app-header';
import { PracticeModuleCards } from './components/practice-module-cards';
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
            Practice the English you use to build software.
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--text-secondary)]">
            Exercises from B1 to C2 plus Software Engineering: verb tenses, modals, the passive voice, and
            technical communication. No lives, no streaks, no noise: answer, understand the feedback, and review the linked theory.
          </p>
        </section>
        <section aria-labelledby="modules-title">
          <h2 id="modules-title" className="mb-5 text-2xl font-semibold text-[var(--text-primary)]">
            Choose a module
          </h2>
          <PracticeModuleCards modules={practiceContent.modules} sections={practiceContent.sections} />
        </section>
      </main>
    </div>
  );
}
