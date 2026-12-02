import { describe, expect, it } from 'vitest';

import { practiceContent } from '@/app/data/practice-content';

import {
  calculateSessionResult,
  createPracticeSession,
  evaluateExercise,
  isSessionComplete,
  normalizeAnswer,
  registerAttempt,
} from './engine';

describe('practice engine', () => {
  it('normalizes configured text answers', () => {
    expect(
      normalizeAnswer('  No Blockers From My Side!  ', {
        caseSensitive: false,
        trimWhitespace: true,
        collapseWhitespace: true,
        ignoreFinalPunctuation: true,
      }),
    ).toBe('no blockers from my side');
  });

  it.each(['multiple-choice', 'fill-blank', 'error-correction', 'rewrite'] as const)(
    'evaluates a correct %s exercise',
    (type) => {
      const exercise = practiceContent.exercises.find((candidate) => candidate.type === type);
      expect(exercise).toBeDefined();
      if (!exercise) return;
      const answer =
        exercise.type === 'multiple-choice' ? exercise.correctOptionId : exercise.acceptedAnswers[0];
      expect(evaluateExercise(exercise, answer).isCorrect).toBe(true);
    },
  );

  it('accepts declared textual variants', () => {
    const exercise = practiceContent.exercises.find(
      (candidate) => candidate.type === 'rewrite' && candidate.acceptedAnswers.length > 1,
    );
    expect(exercise?.type).toBe('rewrite');
    if (!exercise || exercise.type !== 'rewrite') return;
    expect(evaluateExercise(exercise, exercise.acceptedAnswers[1]).isCorrect).toBe(true);
  });

  it('prevents a second scored attempt', () => {
    const section = practiceContent.sections[0];
    const exercise = practiceContent.exercises.find((candidate) => candidate.id === section.exerciseIds[0]);
    expect(exercise).toBeDefined();
    if (!exercise) return;
    const session = registerAttempt(createPracticeSession(section, 'session-test'), exercise, 'wrong');
    expect(() => registerAttempt(session, exercise, 'wrong again')).toThrow('already has a scored attempt');
  });

  it('calculates a completed result and tag breakdown', () => {
    const section = practiceContent.sections[0];
    let session = createPracticeSession(section, 'session-result');
    for (const exerciseId of section.exerciseIds) {
      const exercise = practiceContent.exercises.find((candidate) => candidate.id === exerciseId);
      expect(exercise).toBeDefined();
      if (!exercise) continue;
      const answer =
        exercise.type === 'multiple-choice' ? exercise.correctOptionId : exercise.acceptedAnswers[0];
      session = registerAttempt(session, exercise, answer);
    }
    expect(isSessionComplete(session, section)).toBe(true);
    const result = calculateSessionResult(session, section, practiceContent.exercises);
    expect(result.score).toBe(result.maximumScore);
    expect(result.percentage).toBe(100);
    expect(result.correctAnswers).toBe(section.exerciseIds.length);
    expect(result.byTag.length).toBeGreaterThan(0);
  });
});
