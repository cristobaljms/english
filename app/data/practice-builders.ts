import { DEFAULT_NORMALIZATION } from '@/app/lib/practice/engine';
import type {
  EnglishLevel,
  Exercise,
  ErrorCorrectionExercise,
  FillBlankExercise,
  MultipleChoiceExercise,
  PracticeSection,
  RewriteExercise,
} from '@/app/lib/practice/types';

const POINTS = 100;

export function exerciseId(sectionId: string, index: number) {
  return `${sectionId}-${String(index).padStart(2, '0')}`;
}

export function multipleChoice(
  sectionId: string,
  index: number,
  prompt: string,
  options: [string, string, string, string],
  correctIndex: number,
  explanation: string,
  tags: string[],
  referenceId: string,
  instruction = 'Choose the clearest, most professional option.',
): MultipleChoiceExercise {
  const ids = ['option-a', 'option-b', 'option-c', 'option-d'];
  return {
    id: exerciseId(sectionId, index),
    sectionId,
    type: 'multiple-choice',
    instruction,
    prompt,
    options: options.map((text, optionIndex) => ({ id: ids[optionIndex], text })),
    correctOptionId: ids[correctIndex],
    explanation,
    points: POINTS,
    tags,
    referenceIds: [referenceId],
    version: 1,
  };
}

export function textExercise(
  type: 'fill-blank' | 'error-correction' | 'rewrite',
  sectionId: string,
  index: number,
  prompt: string,
  acceptedAnswers: string[],
  explanation: string,
  tags: string[],
  referenceId: string,
  instruction?: string,
): FillBlankExercise | ErrorCorrectionExercise | RewriteExercise {
  const base = {
    id: exerciseId(sectionId, index),
    sectionId,
    instruction:
      instruction ??
      (type === 'fill-blank'
        ? 'Complete the sentence.'
        : type === 'error-correction'
          ? 'Correct the sentence.'
          : 'Rewrite the sentence in a professional tone.'),
    prompt,
    acceptedAnswers,
    explanation,
    points: POINTS,
    tags,
    referenceIds: [referenceId],
    normalization: DEFAULT_NORMALIZATION,
    version: 1,
  };

  if (type === 'fill-blank') return { ...base, type };
  if (type === 'error-correction') return { ...base, type };
  return { ...base, type };
}

export function section(
  id: string,
  title: string,
  description: string,
  moduleId: string,
  level: EnglishLevel,
  topicId: string,
  objectives: string[],
  referenceIds: string[],
  sectionExercises: Exercise[],
): PracticeSection {
  return {
    id,
    slug: id,
    title,
    description,
    moduleId,
    level,
    topicId,
    objectives,
    estimatedMinutes: 12,
    exerciseIds: sectionExercises.map((exercise) => exercise.id),
    referenceIds,
    version: 1,
  };
}
