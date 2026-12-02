import { z } from 'zod';

import type { PracticeContent } from './types';

const idSchema = z.string().min(1).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const versionSchema = z.number().int().positive();

const topicSchema = z.object({
  id: idSchema,
  slug: idSchema,
  title: z.string().min(1),
  description: z.string().min(1),
  version: versionSchema,
});

const referenceSchema = z.object({
  id: idSchema,
  slug: idSchema,
  title: z.string().min(1),
  summary: z.string().min(1),
  content: z.string().min(1),
  version: versionSchema,
});

const sectionSchema = z.object({
  id: idSchema,
  slug: idSchema,
  title: z.string().min(1),
  description: z.string().min(1),
  level: z.enum(['B2', 'C1', 'C2']),
  topicId: idSchema,
  objectives: z.array(z.string().min(1)).min(1),
  estimatedMinutes: z.number().int().positive(),
  exerciseIds: z.array(idSchema).min(1),
  referenceIds: z.array(idSchema),
  version: versionSchema,
});

const normalizationSchema = z.object({
  caseSensitive: z.boolean(),
  trimWhitespace: z.boolean(),
  collapseWhitespace: z.boolean(),
  ignoreFinalPunctuation: z.boolean(),
});

const exerciseBaseShape = {
  id: idSchema,
  sectionId: idSchema,
  instruction: z.string().min(1),
  prompt: z.string().min(1),
  explanation: z.string().min(1),
  points: z.number().int().positive(),
  tags: z.array(idSchema).min(1),
  referenceIds: z.array(idSchema),
  version: versionSchema,
};

const multipleChoiceSchema = z.object({
  ...exerciseBaseShape,
  type: z.literal('multiple-choice'),
  options: z.array(z.object({ id: idSchema, text: z.string().min(1) })).min(2),
  correctOptionId: idSchema,
});

const textExerciseShape = {
  ...exerciseBaseShape,
  acceptedAnswers: z.array(z.string().min(1)).min(1),
  normalization: normalizationSchema,
};

const exerciseSchema = z.discriminatedUnion('type', [
  multipleChoiceSchema,
  z.object({ ...textExerciseShape, type: z.literal('fill-blank') }),
  z.object({ ...textExerciseShape, type: z.literal('error-correction') }),
  z.object({ ...textExerciseShape, type: z.literal('rewrite') }),
]);

const contentSchema = z.object({
  topics: z.array(topicSchema).min(1),
  references: z.array(referenceSchema),
  sections: z.array(sectionSchema).min(1),
  exercises: z.array(exerciseSchema).min(1),
});

function assertUnique(values: string[], label: string) {
  const seen = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) {
      throw new Error(`${label}: duplicate value "${value}"`);
    }
    seen.add(value);
  }
}

export function loadPracticeContent(input: unknown): PracticeContent {
  const result = contentSchema.safeParse(input);
  if (!result.success) {
    const issue = result.error.issues[0];
    throw new Error(`Invalid practice content at ${issue.path.join('.') || 'root'}: ${issue.message}`);
  }

  const content = result.data;
  assertUnique(content.topics.map((topic) => topic.id), 'Topic id');
  assertUnique(content.topics.map((topic) => topic.slug), 'Topic slug');
  assertUnique(content.references.map((reference) => reference.id), 'Reference id');
  assertUnique(content.references.map((reference) => reference.slug), 'Reference slug');
  assertUnique(content.sections.map((section) => section.id), 'Section id');
  assertUnique(content.sections.map((section) => section.slug), 'Section slug');
  assertUnique(content.exercises.map((exercise) => exercise.id), 'Exercise id');

  const topicIds = new Set(content.topics.map((topic) => topic.id));
  const referenceIds = new Set(content.references.map((reference) => reference.id));
  const exercisesById = new Map(content.exercises.map((exercise) => [exercise.id, exercise]));

  for (const section of content.sections) {
    if (!topicIds.has(section.topicId)) {
      throw new Error(`Section "${section.id}" references missing topic "${section.topicId}"`);
    }
    assertUnique(section.exerciseIds, `Section "${section.id}" exercise id`);
    for (const referenceId of section.referenceIds) {
      if (!referenceIds.has(referenceId)) {
        throw new Error(`Section "${section.id}" references missing reference "${referenceId}"`);
      }
    }
    for (const exerciseId of section.exerciseIds) {
      const exercise = exercisesById.get(exerciseId);
      if (!exercise) {
        throw new Error(`Section "${section.id}" references missing exercise "${exerciseId}"`);
      }
      if (exercise.sectionId !== section.id) {
        throw new Error(`Exercise "${exercise.id}" belongs to "${exercise.sectionId}", not "${section.id}"`);
      }
    }
  }

  const sectionIds = new Set(content.sections.map((section) => section.id));
  for (const exercise of content.exercises) {
    if (!sectionIds.has(exercise.sectionId)) {
      throw new Error(`Exercise "${exercise.id}" references missing section "${exercise.sectionId}"`);
    }
    for (const referenceId of exercise.referenceIds) {
      if (!referenceIds.has(referenceId)) {
        throw new Error(`Exercise "${exercise.id}" references missing reference "${referenceId}"`);
      }
    }
    if (exercise.type === 'multiple-choice') {
      assertUnique(exercise.options.map((option) => option.id), `Exercise "${exercise.id}" option id`);
      if (!exercise.options.some((option) => option.id === exercise.correctOptionId)) {
        throw new Error(`Exercise "${exercise.id}" has invalid correct option "${exercise.correctOptionId}"`);
      }
    }
  }

  return content;
}
