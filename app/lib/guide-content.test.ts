import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { guideManifest, type GuideModuleManifest } from '../data/guide-manifest';
import { GuideContentError, loadGuideChapter, validateGuideManifest } from './guide-content';
import { parseMarkdown } from './markdown';

describe('parseMarkdown anchors', () => {
  it('keeps generated ids unique when a heading repeats', () => {
    const { sections } = parseMarkdown('# Guia\n\n## Ejemplos\n\n## Ejemplos\n');
    expect(sections.map((section) => section.id)).toEqual(['guia', 'ejemplos', 'ejemplos-2']);
  });

  it('uses the override id for a matching heading title', () => {
    const overrides = new Map([['Present Simple', 'present-simple-anchor']]);
    const { sections, html } = parseMarkdown('## Present Simple\n', overrides);
    expect(sections[0].id).toBe('present-simple-anchor');
    expect(html).toContain('id="present-simple-anchor"');
  });
});

describe('guide manifest', () => {
  it('accepts the registered manifest', () => {
    expect(() => validateGuideManifest()).not.toThrow();
  });

  it('registers the five learning modules', () => {
    expect(guideManifest.map((learningModule) => learningModule.id)).toEqual(['b1', 'b2', 'c1', 'c2', 'software-engineering']);
  });

  it('rejects duplicate chapter slugs inside a module', () => {
    const invalid: GuideModuleManifest[] = [
      {
        id: 'b1',
        directory: 'content/b1',
        title: 'B1',
        description: '',
        chapters: [
          { slug: 'a', file: '01.md', title: 'A' },
          { slug: 'a', file: '02.md', title: 'A bis' },
        ],
      },
    ];
    expect(() => validateGuideManifest(invalid)).toThrow(GuideContentError);
  });

  it('rejects duplicate module ids', () => {
    const learningModule = guideManifest[0];
    expect(() => validateGuideManifest([learningModule, learningModule])).toThrow(/Duplicate module/);
  });
});

describe('loadGuideChapter', () => {
  it('loads every registered chapter with an H1 and unique anchors', () => {
    for (const learningModule of guideManifest) {
      for (const chapter of learningModule.chapters) {
        const loaded = loadGuideChapter(learningModule.id, chapter.slug);
        expect(loaded.h1, `${learningModule.id}/${chapter.slug}`).not.toBe('');
        expect(loaded.sections.length, `${learningModule.id}/${chapter.slug}`).toBeGreaterThan(0);
      }
    }
  });

  it('throws for an unregistered chapter', () => {
    expect(() => loadGuideChapter('b1', 'no-existe')).toThrow(/Unregistered chapter/);
  });

  describe('with fixtures', () => {
    let root: string;

    beforeEach(() => {
      root = mkdtempSync(join(tmpdir(), 'guide-content-'));
      mkdirSync(join(root, 'content', 'fixture'), { recursive: true });
    });

    afterEach(() => {
      rmSync(root, { recursive: true, force: true });
    });

    const manifestFor = (chapter: GuideModuleManifest['chapters'][number]): GuideModuleManifest[] => [
      { id: 'b1', directory: 'content/fixture', title: 'B1', description: '', chapters: [chapter] },
    ];

    it('reports a missing source file', () => {
      expect(() => loadGuideChapter('b1', 'cap', manifestFor({ slug: 'cap', file: 'missing.md', title: 'Cap' }), root)).toThrow(
        /Missing chapter file/,
      );
    });

    it('reports a chapter without H1', () => {
      writeFileSync(join(root, 'content', 'fixture', 'cap.md'), '## Subtitle only\n');
      expect(() => loadGuideChapter('b1', 'cap', manifestFor({ slug: 'cap', file: 'cap.md', title: 'Cap' }), root)).toThrow(
        /H1/,
      );
    });

    it('reports an anchor that points to a missing heading', () => {
      writeFileSync(join(root, 'content', 'fixture', 'cap.md'), '# Title\n\n## Real\n');
      const chapter = { slug: 'cap', file: 'cap.md', title: 'Cap', anchors: { Ghost: 'ghost' } };
      expect(() => loadGuideChapter('b1', 'cap', manifestFor(chapter), root)).toThrow(/missing heading/);
    });

    it('reports duplicate ids produced by anchor overrides', () => {
      writeFileSync(join(root, 'content', 'fixture', 'cap.md'), '# Title\n\n## One\n\n## Two\n');
      const chapter = { slug: 'cap', file: 'cap.md', title: 'Cap', anchors: { One: 'title' } };
      expect(() => loadGuideChapter('b1', 'cap', manifestFor(chapter), root)).toThrow(/Duplicate anchor/);
    });

    it('applies anchor overrides to published headings', () => {
      writeFileSync(join(root, 'content', 'fixture', 'cap.md'), '# Title\n\n## Present Simple\n');
      const chapter = { slug: 'cap', file: 'cap.md', title: 'Cap', anchors: { 'Present Simple': 'present-simple-anchor' } };
      const loaded = loadGuideChapter('b1', 'cap', manifestFor(chapter), root);
      expect(loaded.sections.map((section) => section.id)).toEqual(['title', 'present-simple-anchor']);
    });
  });
});
