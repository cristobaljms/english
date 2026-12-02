'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

import {
  calculateSessionResult,
  createPracticeSession,
  evaluateExercise,
  registerAttempt,
} from '@/app/lib/practice/engine';
import { referenceHref } from '@/app/lib/guide-links';
import type {
  Exercise,
  ExerciseEvaluation,
  LearningReference,
  PracticeSection,
  PracticeSession,
  SessionResult,
} from '@/app/lib/practice/types';

type PracticeRunnerProps = {
  section: PracticeSection;
  exercises: Exercise[];
  references: LearningReference[];
};

function ReferenceLinks({ references }: { references: LearningReference[] }) {
  if (references.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {references.map((reference) => (
        <Link
          key={reference.id}
          href={referenceHref(reference)}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-semibold text-[var(--accent)] underline underline-offset-4"
        >
          {reference.title} ↗
        </Link>
      ))}
    </div>
  );
}

function Results({
  result,
  onRepeat,
}: {
  result: SessionResult;
  onRepeat: () => void;
}) {
  const strengths = result.byTag.filter((item) => item.percentage >= 70);
  const review = result.byTag.filter((item) => item.percentage < 70);

  return (
    <section aria-labelledby="result-title" className="space-y-6">
      <div className="rounded-2xl border border-[var(--border-accent)] bg-[var(--surface)] p-6 text-center sm:p-9">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-text)]">
          Sesión completada
        </p>
        <h2 id="result-title" className="mt-3 text-3xl font-semibold text-[var(--text-primary)]">
          {result.percentage}% de precisión
        </h2>
        <p className="mt-3 text-[var(--text-secondary)]">
          {result.score} / {result.maximumScore} puntos · {result.correctAnswers} de {result.totalExercises}{' '}
          respuestas correctas
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h3 className="font-semibold text-[var(--text-primary)]">Fortalezas</h3>
          {strengths.length ? (
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              {strengths.map((item) => (
                <li key={item.tag}>✓ {item.tag} · {item.percentage}%</li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-[var(--text-secondary)]">Repite la sección para consolidar los conceptos.</p>
          )}
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h3 className="font-semibold text-[var(--text-primary)]">Para repasar</h3>
          {review.length ? (
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              {review.map((item) => (
                <li key={item.tag}>→ {item.tag} · {item.percentage}%</li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-[var(--text-secondary)]">Buen dominio de todas las competencias practicadas.</p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onRepeat}
          className="rounded-xl bg-[var(--surface-contrast)] px-5 py-3 font-semibold text-[var(--text-inverse)]"
        >
          Repetir sección
        </button>
        <Link
          href="/"
          className="rounded-xl border border-[var(--border-strong)] px-5 py-3 font-semibold text-[var(--text-primary)]"
        >
          Volver al catálogo
        </Link>
      </div>
    </section>
  );
}

export function PracticeRunner({ section, exercises, references }: PracticeRunnerProps) {
  const [session, setSession] = useState<PracticeSession | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<ExerciseEvaluation | null>(null);
  const [result, setResult] = useState<SessionResult | null>(null);
  const referencesById = useMemo(
    () => new Map(references.map((reference) => [reference.id, reference])),
    [references],
  );
  const currentExercise = exercises[currentIndex];

  function startSession() {
    setSession(createPracticeSession(section));
    setCurrentIndex(0);
    setAnswer('');
    setFeedback(null);
    setResult(null);
  }

  function submitAnswer() {
    if (!session || !currentExercise || !answer.trim() || feedback) return;
    const evaluation = evaluateExercise(currentExercise, answer);
    setSession(registerAttempt(session, currentExercise, answer));
    setFeedback(evaluation);
  }

  function continueSession() {
    if (!session || !feedback) return;
    if (currentIndex === exercises.length - 1) {
      setResult(calculateSessionResult(session, section, exercises));
      return;
    }
    setCurrentIndex((index) => index + 1);
    setAnswer('');
    setFeedback(null);
  }

  if (!session) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <h2 className="text-2xl font-semibold text-[var(--text-primary)]">Objetivos</h2>
        <ul className="mt-4 space-y-2 text-[var(--text-secondary)]">
          {section.objectives.map((objective) => (
            <li key={objective}>✓ {objective}</li>
          ))}
        </ul>
        <div className="mt-5">
          <ReferenceLinks references={references} />
        </div>
        <button
          type="button"
          onClick={startSession}
          className="mt-7 rounded-xl bg-[var(--surface-contrast)] px-6 py-3 font-semibold text-[var(--text-inverse)]"
        >
          Comenzar {exercises.length} ejercicios
        </button>
        <p className="mt-3 text-sm text-[var(--text-muted)]">La sesión no se guarda al salir o recargar.</p>
      </div>
    );
  }

  if (result) {
    return <Results result={result} onRepeat={startSession} />;
  }

  const exerciseReferences = currentExercise.referenceIds
    .map((id) => referencesById.get(id))
    .filter((reference): reference is LearningReference => Boolean(reference));
  const progress = ((currentIndex + 1) / exercises.length) * 100;

  return (
    <section aria-labelledby="exercise-title" className="space-y-5">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
        <div className="flex items-center justify-between gap-4 text-sm text-[var(--text-secondary)]">
          <span>Ejercicio {currentIndex + 1} de {exercises.length}</span>
          <span>{currentExercise.points} puntos</span>
        </div>
        <div
          className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--module-badge)]"
          role="progressbar"
          aria-label="Progreso de la sesión"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${progress}%` }} />
        </div>

        <p className="mt-7 text-sm font-semibold uppercase tracking-[0.15em] text-[var(--accent-text)]">
          {currentExercise.instruction}
        </p>
        <h2 id="exercise-title" className="mt-3 text-xl font-semibold leading-8 text-[var(--text-primary)] sm:text-2xl">
          {currentExercise.prompt}
        </h2>

        {currentExercise.type === 'multiple-choice' ? (
          <fieldset className="mt-6 grid gap-3" disabled={Boolean(feedback)}>
            <legend className="sr-only">Opciones de respuesta</legend>
            {currentExercise.options.map((option) => (
              <label
                key={option.id}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 text-[var(--text-secondary)] has-[:checked]:border-[var(--accent)] has-[:checked]:text-[var(--text-primary)]"
              >
                <input
                  type="radio"
                  name={currentExercise.id}
                  value={option.id}
                  checked={answer === option.id}
                  onChange={(event) => setAnswer(event.target.value)}
                  className="mt-1"
                />
                {option.text}
              </label>
            ))}
          </fieldset>
        ) : (
          <label className="mt-6 grid gap-2 text-sm font-medium text-[var(--text-secondary)]">
            Tu respuesta
            <textarea
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              disabled={Boolean(feedback)}
              rows={4}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 text-base text-[var(--text-primary)]"
            />
          </label>
        )}

        {!feedback ? (
          <button
            type="button"
            onClick={submitAnswer}
            disabled={!answer.trim()}
            className="mt-6 rounded-xl bg-[var(--surface-contrast)] px-5 py-3 font-semibold text-[var(--text-inverse)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Comprobar respuesta
          </button>
        ) : (
          <div
            className={`mt-6 rounded-xl border p-5 ${
              feedback.isCorrect
                ? 'border-emerald-500 bg-emerald-500/10'
                : 'border-amber-500 bg-amber-500/10'
            }`}
            role="status"
            aria-live="polite"
          >
            <h3 className="font-semibold text-[var(--text-primary)]">
              {feedback.isCorrect ? 'Respuesta correcta' : 'Revisa esta respuesta'}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              <strong>Respuesta esperada:</strong> {feedback.expectedAnswer}
            </p>
            <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{feedback.explanation}</p>
            <div className="mt-3">
              <ReferenceLinks references={exerciseReferences} />
            </div>
            <button
              type="button"
              onClick={continueSession}
              className="mt-5 rounded-xl bg-[var(--surface-contrast)] px-5 py-3 font-semibold text-[var(--text-inverse)]"
            >
              {currentIndex === exercises.length - 1 ? 'Ver resultado' : 'Continuar'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
