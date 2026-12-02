import type { PracticeContent } from './types';

export const SECTION_EXERCISE_COUNT = 10;
export const MIN_EXERCISE_TYPES_PER_SECTION = 3;

function normalizePrompt(prompt: string) {
  return prompt.trim().replace(/\s+/g, ' ').toLowerCase();
}

export function assertCurriculumQuality(content: PracticeContent, legacySectionIds: ReadonlySet<string> = new Set()) {
  const promptOwners = new Map<string, string>();

  for (const section of content.sections) {
    if (legacySectionIds.has(section.id)) continue;

    if (section.referenceIds.length === 0) {
      throw new Error(`Section ${section.id}: must link at least one theory reference`);
    }

    const exercises = content.exercises.filter((exercise) => exercise.sectionId === section.id);

    if (exercises.length !== SECTION_EXERCISE_COUNT) {
      throw new Error(
        `Section ${section.id}: expected ${SECTION_EXERCISE_COUNT} exercises, found ${exercises.length}`,
      );
    }

    const types = new Set(exercises.map((exercise) => exercise.type));
    if (types.size < MIN_EXERCISE_TYPES_PER_SECTION) {
      throw new Error(
        `Section ${section.id}: expected at least ${MIN_EXERCISE_TYPES_PER_SECTION} exercise types, found ${types.size}`,
      );
    }

    for (const exercise of exercises) {
      if (exercise.referenceIds.length === 0) {
        throw new Error(`Exercise ${exercise.id}: must link at least one theory reference`);
      }
      if (exercise.tags.length === 0) {
        throw new Error(`Exercise ${exercise.id}: must have at least one tag`);
      }

      const promptKey = normalizePrompt(exercise.prompt);
      const owner = promptOwners.get(promptKey);
      if (owner) {
        throw new Error(`Exercise ${exercise.id}: prompt duplicates ${owner}`);
      }
      promptOwners.set(promptKey, exercise.id);
    }
  }
}
