import { ENGLISH_LEVELS, type EnglishLevel, type PracticeSection, type Topic } from './types';

export function getModuleSections(sections: readonly PracticeSection[], moduleId: string): PracticeSection[] {
  return sections.filter((section) => section.moduleId === moduleId);
}

export function getModuleTopics(topics: readonly Topic[], sections: readonly PracticeSection[]): Topic[] {
  const usedTopicIds = new Set(sections.map((section) => section.topicId));
  return topics.filter((topic) => usedTopicIds.has(topic.id));
}

export function getSectionLevels(sections: readonly PracticeSection[]): EnglishLevel[] {
  const usedLevels = new Set(sections.map((section) => section.level));
  return ENGLISH_LEVELS.filter((level) => usedLevels.has(level));
}

export function hasMixedLevels(sections: readonly PracticeSection[]): boolean {
  return getSectionLevels(sections).length > 1;
}
