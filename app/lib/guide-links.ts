import { guideChapterHref } from './guide-routes';
import type { LearningReference, PracticeSection } from './practice/types';

export function referenceHref(
  reference: Pick<LearningReference, 'moduleId' | 'chapterSlug' | 'anchorId'>,
): string {
  const chapterHref = guideChapterHref(reference.moduleId, reference.chapterSlug);
  return reference.anchorId ? `${chapterHref}#${reference.anchorId}` : chapterHref;
}

export function getPracticeForChapter(
  sections: readonly PracticeSection[],
  references: readonly LearningReference[],
  moduleId: string,
  chapterSlug: string,
): PracticeSection[] {
  const chapterReferenceIds = new Set(
    references
      .filter((reference) => reference.moduleId === moduleId && reference.chapterSlug === chapterSlug)
      .map((reference) => reference.id),
  );
  return sections.filter((section) => section.referenceIds.some((id) => chapterReferenceIds.has(id)));
}
