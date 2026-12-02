import { describe, expect, it } from 'vitest';
import { guideManifest, type GuideModuleId } from '../data/guide-manifest';
import { practiceContent } from '../data/practice-content';
import { loadGuideChapter } from './guide-content';
import { getPracticeForChapter, referenceHref } from './guide-links';

describe('referenceHref', () => {
  it('links to the chapter with the anchor fragment', () => {
    expect(
      referenceHref({ moduleId: 'software-engineering', chapterSlug: 'agile-communication', anchorId: 'giving-soft-suggestions' }),
    ).toBe('/reference/guides/software-engineering/agile-communication#giving-soft-suggestions');
  });

  it('links to the chapter without a fragment when no anchor is set', () => {
    expect(referenceHref({ moduleId: 'b1', chapterSlug: 'basic-verb-tenses' })).toBe('/reference/guides/b1/basic-verb-tenses');
  });
});

describe('practice references against real guide content', () => {
  it.each(practiceContent.references.map((reference) => [reference.id, reference] as const))(
    '%s resolves to an existing chapter and anchor',
    (_id, reference) => {
      const chapter = loadGuideChapter(reference.moduleId as GuideModuleId, reference.chapterSlug);
      if (reference.anchorId) {
        expect(chapter.sections.map((section) => section.id)).toContain(reference.anchorId);
      }
    },
  );
});

describe('getPracticeForChapter', () => {
  it('returns the practice sections whose references target the chapter', () => {
    const sections = getPracticeForChapter(
      practiceContent.sections,
      practiceContent.references,
      'software-engineering',
      'architecture-and-logical-flows',
    );
    const slugs = sections.map((section) => section.slug);
    expect(slugs.length).toBeGreaterThan(0);
    for (const section of sections) {
      expect(section.referenceIds.some((id) => ['ref-architecture-flows', 'ref-architecture-tradeoffs'].includes(id))).toBe(true);
    }
  });

  it('returns nothing for a chapter without references', () => {
    expect(getPracticeForChapter(practiceContent.sections, practiceContent.references, 'software-engineering', 'introduction-and-index')).toEqual([]);
  });
});

describe('practice chapters coverage', () => {
  const practiceChapters = guideManifest.flatMap((module) =>
    module.chapters
      .filter((chapter) => chapter.practice)
      .map((chapter) => ({ moduleId: module.id, slug: chapter.slug })),
  );

  it('flags practice chapters in the manifest', () => {
    expect(practiceChapters.length).toBeGreaterThan(0);
  });

  it.each(practiceChapters)('covers $moduleId/$slug with at least one section', ({ moduleId, slug }) => {
    expect(getPracticeForChapter(practiceContent.sections, practiceContent.references, moduleId, slug).length).toBeGreaterThan(0);
  });
});
