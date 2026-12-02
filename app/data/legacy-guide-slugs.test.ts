import { describe, expect, it } from 'vitest';

import { guideManifest } from './guide-manifest';
import { legacyGuideSlugs } from './legacy-guide-slugs';

const legacyEntries = Object.entries(legacyGuideSlugs).flatMap(([moduleId, slugs]) =>
  Object.entries(slugs).map(([legacySlug, slug]) => ({ moduleId, legacySlug, slug })),
);

describe('legacy guide slugs', () => {
  it.each(legacyEntries)('redirects $moduleId/$legacySlug to an existing chapter', ({ moduleId, legacySlug, slug }) => {
    const chapters = guideManifest.find((learningModule) => learningModule.id === moduleId)?.chapters ?? [];
    const slugs = chapters.map((chapter) => chapter.slug);
    expect(slugs).toContain(slug);
    expect(slugs).not.toContain(legacySlug);
  });
});
