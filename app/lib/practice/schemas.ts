import { z } from 'zod';

import { ENGLISH_LEVELS, type LearningModule, type PracticeContent } from './types';

const idSchema = z.string().min(1).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const versionSchema = z.number().int().positive();
const levelSchema = z.enum(ENGLISH_LEVELS);

const moduleBaseShape = {
  id: idSchema,
  slug: idSchema,
  title: z.string().min(1),
  description: z.string().min(1),
  order: z.number().int().positive(),
  version: versionSchema,
};

const moduleSchema = z.discriminatedUnion('kind', [
  z.object({ ...moduleBaseShape, kind: z.literal('cefr'), level: levelSchema }),
  z.object({ ...moduleBaseShape, kind: z.literal('domain') }),
]);

const topicSchema = z.object({
  id: idSchema,
  slug: idSchema,
  title: z.string().min(1),
  description: z.string().min(1),
  version: versionSchema,
});

const referenceSchema = z.object({
  id: idSchema,
  moduleId: idSchema,
  chapterSlug: idSchema,
  anchorId: idSchema.optional(),
  title: z.string().min(1),
  summary: z.string().min(1),
  version: versionSchema,
});

const sectionSchema = z.object({
  id: idSchema,
  slug: idSchema,
  title: z.string().min(1),
  description: z.string().min(1),
  moduleId: idSchema,
  level: levelSchema,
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
  modules: z.array(moduleSchema).min(1),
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

function assertCurriculumModules(modules: LearningModule[]) {
  for (const level of ENGLISH_LEVELS) {
    const count = modules.filter((learningModule) => learningModule.kind === 'cefr' && learningModule.level === level).length;
    if (count !== 1) {
      throw new Error(`Module level ${level}: expected exactly one CEFR module, found ${count}`);
    }
  }
  const domainCount = modules.filter((learningModule) => learningModule.kind === 'domain').length;
  if (domainCount !== 1) {
    throw new Error(`Modules: expected exactly one domain module, found ${domainCount}`);
  }
}

export function loadPracticeContent(input: unknown): PracticeContent {
  const result = contentSchema.safeParse(input);
  if (!result.success) {
    const issue = result.error.issues[0];
    throw new Error(`Invalid practice content at ${issue.path.join('.') || 'root'}: ${issue.message}`);
  }

  const content = result.data;
  assertCurriculumModules(content.modules);
  assertUnique(content.modules.map((learningModule) => learningModule.id), 'Module id');
  assertUnique(content.modules.map((learningModule) => learningModule.slug), 'Module slug');
  assertUnique(content.modules.map((learningModule) => String(learningModule.order)), 'Module order');
  assertUnique(content.topics.map((topic) => topic.id), 'Topic id');
  assertUnique(content.topics.map((topic) => topic.slug), 'Topic slug');
  assertUnique(content.references.map((reference) => reference.id), 'Reference id');
  assertUnique(content.sections.map((section) => section.id), 'Section id');
  assertUnique(content.sections.map((section) => section.slug), 'Section slug');
  assertUnique(content.exercises.map((exercise) => exercise.id), 'Exercise id');

  const modulesById = new Map(content.modules.map((learningModule) => [learningModule.id, learningModule]));
  const topicIds = new Set(content.topics.map((topic) => topic.id));
  const referenceIds = new Set(content.references.map((reference) => reference.id));
  const exercisesById = new Map(content.exercises.map((exercise) => [exercise.id, exercise]));

  for (const section of content.sections) {
    const learningModule = modulesById.get(section.moduleId);
    if (!learningModule) {
      throw new Error(`Section "${section.id}" references missing module "${section.moduleId}"`);
    }
    if (learningModule.kind === 'cefr' && learningModule.level !== section.level) {
      throw new Error(
        `Section "${section.id}" declares level ${section.level} but module "${learningModule.id}" is ${learningModule.level}`,
      );
    }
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
