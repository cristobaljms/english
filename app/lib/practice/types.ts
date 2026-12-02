export const ENGLISH_LEVELS = ['B1', 'B2', 'C1', 'C2'] as const;

export type EnglishLevel = (typeof ENGLISH_LEVELS)[number];

type LearningModuleBase = {
  id: string;
  slug: string;
  title: string;
  description: string;
  order: number;
  version: number;
};

export type CefrLearningModule = LearningModuleBase & {
  kind: 'cefr';
  level: EnglishLevel;
};

export type DomainLearningModule = LearningModuleBase & {
  kind: 'domain';
};

export type LearningModule = CefrLearningModule | DomainLearningModule;

export type Topic = {
  id: string;
  slug: string;
  title: string;
  description: string;
  version: number;
};

export type LearningReference = {
  id: string;
  moduleId: string;
  chapterSlug: string;
  anchorId?: string;
  title: string;
  summary: string;
  version: number;
};

export type PracticeSection = {
  id: string;
  slug: string;
  title: string;
  description: string;
  moduleId: string;
  level: EnglishLevel;
  topicId: string;
  objectives: string[];
  estimatedMinutes: number;
  exerciseIds: string[];
  referenceIds: string[];
  version: number;
};

export type TextNormalization = {
  caseSensitive: boolean;
  trimWhitespace: boolean;
  collapseWhitespace: boolean;
  ignoreFinalPunctuation: boolean;
};

export type ExerciseBase = {
  id: string;
  sectionId: string;
  instruction: string;
  prompt: string;
  explanation: string;
  points: number;
  tags: string[];
  referenceIds: string[];
  version: number;
};

export type MultipleChoiceExercise = ExerciseBase & {
  type: 'multiple-choice';
  options: Array<{
    id: string;
    text: string;
  }>;
  correctOptionId: string;
};

export type TextExerciseBase = ExerciseBase & {
  acceptedAnswers: string[];
  normalization: TextNormalization;
};

export type FillBlankExercise = TextExerciseBase & {
  type: 'fill-blank';
};

export type ErrorCorrectionExercise = TextExerciseBase & {
  type: 'error-correction';
};

export type RewriteExercise = TextExerciseBase & {
  type: 'rewrite';
};

export type Exercise =
  | MultipleChoiceExercise
  | FillBlankExercise
  | ErrorCorrectionExercise
  | RewriteExercise;

export type PracticeContent = {
  modules: LearningModule[];
  topics: Topic[];
  references: LearningReference[];
  sections: PracticeSection[];
  exercises: Exercise[];
};

export type ExerciseEvaluation = {
  isCorrect: boolean;
  earnedPoints: number;
  expectedAnswer: string;
  explanation: string;
};

export type ExerciseAttempt = {
  exerciseId: string;
  answer: string;
  isCorrect: boolean;
  earnedPoints: number;
  answeredAt: string;
};

export type PracticeSession = {
  id: string;
  sectionId: string;
  startedAt: string;
  attempts: ExerciseAttempt[];
};

export type TagResult = {
  tag: string;
  correct: number;
  total: number;
  percentage: number;
};

export type SessionResult = {
  score: number;
  maximumScore: number;
  percentage: number;
  correctAnswers: number;
  totalExercises: number;
  byTag: TagResult[];
};
