import type {
  Exercise,
  ExerciseAttempt,
  ExerciseEvaluation,
  PracticeSection,
  PracticeSession,
  SessionResult,
  TextNormalization,
} from './types';

export const DEFAULT_NORMALIZATION: TextNormalization = {
  caseSensitive: false,
  trimWhitespace: true,
  collapseWhitespace: true,
  ignoreFinalPunctuation: true,
};

export function normalizeAnswer(value: string, options: TextNormalization): string {
  let normalized = value;
  if (options.trimWhitespace) normalized = normalized.trim();
  if (options.collapseWhitespace) normalized = normalized.replace(/\s+/g, ' ');
  if (options.ignoreFinalPunctuation) normalized = normalized.replace(/[.!?]+$/g, '');
  if (!options.caseSensitive) normalized = normalized.toLocaleLowerCase('en');
  return normalized;
}

export function evaluateExercise(exercise: Exercise, answer: string): ExerciseEvaluation {
  if (exercise.type === 'multiple-choice') {
    const correctOption = exercise.options.find((option) => option.id === exercise.correctOptionId);
    if (!correctOption) {
      throw new Error(`Exercise "${exercise.id}" has no matching correct option`);
    }
    const isCorrect = answer === exercise.correctOptionId;
    return {
      isCorrect,
      earnedPoints: isCorrect ? exercise.points : 0,
      expectedAnswer: correctOption.text,
      explanation: exercise.explanation,
    };
  }

  const normalizedAnswer = normalizeAnswer(answer, exercise.normalization);
  const isCorrect = exercise.acceptedAnswers.some(
    (accepted) => normalizeAnswer(accepted, exercise.normalization) === normalizedAnswer,
  );

  return {
    isCorrect,
    earnedPoints: isCorrect ? exercise.points : 0,
    expectedAnswer: exercise.acceptedAnswers[0],
    explanation: exercise.explanation,
  };
}

export function createPracticeSession(
  section: PracticeSection,
  id = `session-${Date.now()}`,
  startedAt = new Date().toISOString(),
): PracticeSession {
  return {
    id,
    sectionId: section.id,
    startedAt,
    attempts: [],
  };
}

export function registerAttempt(
  session: PracticeSession,
  exercise: Exercise,
  answer: string,
  answeredAt = new Date().toISOString(),
): PracticeSession {
  if (session.sectionId !== exercise.sectionId) {
    throw new Error(`Exercise "${exercise.id}" does not belong to session section "${session.sectionId}"`);
  }
  if (session.attempts.some((attempt) => attempt.exerciseId === exercise.id)) {
    throw new Error(`Exercise "${exercise.id}" already has a scored attempt`);
  }

  const evaluation = evaluateExercise(exercise, answer);
  const attempt: ExerciseAttempt = {
    exerciseId: exercise.id,
    answer,
    isCorrect: evaluation.isCorrect,
    earnedPoints: evaluation.earnedPoints,
    answeredAt,
  };

  return { ...session, attempts: [...session.attempts, attempt] };
}

export function isSessionComplete(session: PracticeSession, section: PracticeSection): boolean {
  return section.exerciseIds.every((exerciseId) =>
    session.attempts.some((attempt) => attempt.exerciseId === exerciseId),
  );
}

export function calculateSessionResult(
  session: PracticeSession,
  section: PracticeSection,
  exercises: Exercise[],
): SessionResult {
  if (!isSessionComplete(session, section)) {
    throw new Error(`Session "${session.id}" is incomplete`);
  }

  const sectionExercises = section.exerciseIds.map((id) => {
    const exercise = exercises.find((candidate) => candidate.id === id);
    if (!exercise) throw new Error(`Missing exercise "${id}" while calculating result`);
    return exercise;
  });
  const attemptsByExercise = new Map(session.attempts.map((attempt) => [attempt.exerciseId, attempt]));
  const maximumScore = sectionExercises.reduce((total, exercise) => total + exercise.points, 0);
  const score = sectionExercises.reduce(
    (total, exercise) => total + (attemptsByExercise.get(exercise.id)?.earnedPoints ?? 0),
    0,
  );
  const correctAnswers = sectionExercises.filter(
    (exercise) => attemptsByExercise.get(exercise.id)?.isCorrect,
  ).length;
  const tags = [...new Set(sectionExercises.flatMap((exercise) => exercise.tags))].sort();
  const byTag = tags.map((tag) => {
    const taggedExercises = sectionExercises.filter((exercise) => exercise.tags.includes(tag));
    const correct = taggedExercises.filter(
      (exercise) => attemptsByExercise.get(exercise.id)?.isCorrect,
    ).length;
    return {
      tag,
      correct,
      total: taggedExercises.length,
      percentage: Math.round((correct / taggedExercises.length) * 100),
    };
  });

  return {
    score,
    maximumScore,
    percentage: maximumScore === 0 ? 0 : Math.round((score / maximumScore) * 100),
    correctAnswers,
    totalExercises: sectionExercises.length,
    byTag,
  };
}
