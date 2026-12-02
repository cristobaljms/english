import { describe, expect, it } from 'vitest';
import { guideManifest } from '@/app/data/guide-manifest';
import { GUIDES_HOME_HREF, guideChapterHref, guideModuleHref } from './guide-routes';

describe('guide routes', () => {
  it('builds module and chapter hrefs under the guides home', () => {
    expect(GUIDES_HOME_HREF).toBe('/reference/guides');
    expect(guideModuleHref('b1')).toBe('/reference/guides/b1');
    expect(guideChapterHref('b1', 'modales-basicos')).toBe('/reference/guides/b1/modales-basicos');
  });

  it('produces a href for every manifest chapter', () => {
    for (const learningModule of guideManifest) {
      for (const chapter of learningModule.chapters) {
        const href = guideChapterHref(learningModule.id, chapter.slug);
        expect(href).toBe(`/reference/guides/${learningModule.id}/${chapter.slug}`);
        expect(href.startsWith(guideModuleHref(learningModule.id) + '/')).toBe(true);
      }
    }
  });
});
