import { describe, expect, it } from 'vitest';

import { practiceContent } from '@/app/data/practice-content';

import { assertCurriculumQuality } from './curriculum-rules';
import type { Exercise, PracticeContent, PracticeSection } from './types';

function exercise(index: number, overrides: Partial<Exercise> = {}): Exercise {
  return {
    id: `s1-${String(index).padStart(2, '0')}`,
    sectionId: 's1',
    type: (['multiple-choice', 'fill-blank', 'rewrite'] as const)[index % 3],
    instruction: 'Elige la opción correcta.',
    prompt: `Frase de prueba número ${index}`,
    explanation: 'Explicación.',
    points: 100,
    tags: ['tag'],
    referenceIds: ['ref-1'],
    version: 1,
    ...overrides,
  } as Exercise;
}

function fixture(items: readonly object[], section: Partial<PracticeSection> = {}): PracticeContent {
  const exercises = items as Exercise[];
  return {
    modules: [],
    topics: [],
    references: [],
    sections: [
      {
        id: 's1',
        slug: 's1',
        title: 'Sección',
        description: 'Descripción',
        moduleId: 'b1',
        level: 'B1',
        topicId: 't1',
        objectives: [],
        estimatedMinutes: 12,
        exerciseIds: exercises.map((item) => item.id),
        referenceIds: ['ref-1'],
        version: 1,
        ...section,
      },
    ],
    exercises,
  };
}

function tenExercises() {
  return Array.from({ length: 10 }, (_, index) => exercise(index + 1));
}

describe('assertCurriculumQuality', () => {
  it('accepts a section with 10 exercises, 3 types, references and tags', () => {
    const exercises = tenExercises().map((item, index) =>
      index < 4
        ? { ...item, type: 'multiple-choice' as const }
        : index < 7
          ? { ...item, type: 'fill-blank' as const }
          : { ...item, type: 'rewrite' as const },
    );
    expect(() => assertCurriculumQuality(fixture(exercises))).not.toThrow();
  });

  it('rejects a section with 9 exercises', () => {
    const exercises = tenExercises().slice(0, 9);
    expect(() => assertCurriculumQuality(fixture(exercises))).toThrow(/expected 10 exercises, found 9/);
  });

  it('rejects a section with fewer than 3 exercise types', () => {
    const exercises = tenExercises().map((item) => ({ ...item, type: 'fill-blank' as const }));
    expect(() => assertCurriculumQuality(fixture(exercises))).toThrow(/expected at least 3 exercise types/);
  });

  it('rejects duplicated prompts across sections', () => {
    const exercises = tenExercises().map((item, index) =>
      index === 1 ? { ...item, prompt: '  frase de PRUEBA número 1 ' } : item,
    );
    expect(() => assertCurriculumQuality(fixture(exercises))).toThrow(/duplicates s1-01/);
  });

  it('rejects an exercise without a theory reference', () => {
    const exercises = tenExercises().map((item, index) => (index === 0 ? { ...item, referenceIds: [] } : item));
    expect(() => assertCurriculumQuality(fixture(exercises))).toThrow(/s1-01: must link at least one theory reference/);
  });

  it('rejects a section without a theory reference', () => {
    expect(() => assertCurriculumQuality(fixture(tenExercises(), { referenceIds: [] }))).toThrow(
      /s1: must link at least one theory reference/,
    );
  });

  it('rejects an exercise without tags', () => {
    const exercises = tenExercises().map((item, index) => (index === 2 ? { ...item, tags: [] } : item));
    expect(() => assertCurriculumQuality(fixture(exercises))).toThrow(/s1-03: must have at least one tag/);
  });

  it('skips sections listed as legacy', () => {
    const exercises = tenExercises().slice(0, 2);
    expect(() => assertCurriculumQuality(fixture(exercises), new Set(['s1']))).not.toThrow();
  });

  it('accepts the real practice content', () => {
    const legacy = new Set([
      'agile-blockers-b2',
      'agile-planning-c1',
      'code-review-feedback-b2',
      'code-review-nuance-c1',
      'architecture-flows-b2',
      'architecture-tradeoffs-c1',
    ]);
    expect(() => assertCurriculumQuality(practiceContent, legacy)).not.toThrow();
  });
});
