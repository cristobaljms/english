import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';

import { guideManifest } from '../data/guide-manifest';
import { practiceContent } from '../data/practice-content';

const ROOT = process.cwd();

const SPANISH_CHARACTERS = /[áéíóúñüÁÉÍÓÚÑÜ¿¡]/;

// High-signal Spanish function words that do not occur as standalone English words.
const SPANISH_WORDS = [
  'al', 'como', 'cuando', 'del', 'ejemplo', 'ejemplos', 'el', 'esta', 'este', 'estos', 'la', 'las', 'los',
  'muy', 'para', 'pero', 'por', 'porque', 'que', 'se', 'sus', 'una', 'unas', 'uno', 'unos', 'usar',
];
// Short words like "el", "la" or "se" are too ambiguous in source code, so code only uses the longer list.
const SPANISH_CODE_WORDS = SPANISH_WORDS.filter((word) => word.length > 2);

// Legitimate English words or loanwords that would otherwise match the patterns above.
const ALLOWLIST = ['café', 'cliché', 'déjà vu', 'fiancé', 'résumé', 'per se', 'et al'];

// Identifier fields are internal (never rendered as prose) and may keep historical names.
const IDENTIFIER_KEYS = new Set([
  'id',
  'slug',
  'moduleId',
  'topicId',
  'sectionId',
  'chapterSlug',
  'anchorId',
  'referenceIds',
  'exerciseIds',
  'correctOptionId',
  'directory',
  'file',
]);

// Source files that are allowed to contain Spanish: tests, and the legacy slug map used only for redirects.
const SOURCE_EXCLUSIONS = [/\.test\.tsx?$/, /app\/data\/legacy-guide-slugs\.ts$/, /app\/data\/practice-[^/]+\.ts$/];

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function wordPattern(words: string[]) {
  return new RegExp(`(?<![\\p{L}\\p{N}_'-])(${words.map(escapeRegExp).join('|')})(?![\\p{L}\\p{N}_'-])`, 'iu');
}

const proseWords = wordPattern(SPANISH_WORDS);
const codeWords = wordPattern(SPANISH_CODE_WORDS);
const allowlisted = new RegExp(`(?<![\\p{L}])(${ALLOWLIST.map(escapeRegExp).join('|')})(?![\\p{L}])`, 'giu');

function findSpanish(text: string, mode: 'prose' | 'code' = 'prose'): string | null {
  const cleaned = text.replace(allowlisted, '');
  const character = cleaned.match(SPANISH_CHARACTERS);
  if (character) return character[0];
  const word = cleaned.match(mode === 'prose' ? proseWords : codeWords);
  return word ? word[1] : null;
}

function listFiles(directory: string, extensions: string[]): string[] {
  return readdirSync(directory).flatMap((entry) => {
    const path = join(directory, entry);
    if (statSync(path).isDirectory()) return listFiles(path, extensions);
    return extensions.some((extension) => path.endsWith(extension)) ? [path] : [];
  });
}

function collectStrings(value: unknown, path: string, out: Array<{ path: string; text: string }>) {
  if (typeof value === 'string') {
    out.push({ path, text: value });
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => collectStrings(item, `${path}[${index}]`, out));
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      if (!IDENTIFIER_KEYS.has(key)) collectStrings(child, `${path}.${key}`, out);
    }
  }
}

function lineFindings(path: string, content: string, mode: 'prose' | 'code') {
  return content.split('\n').flatMap((line, index) => {
    const match = findSpanish(line, mode);
    return match ? [`${relative(ROOT, path)}:${index + 1} "${match}" → ${line.trim()}`] : [];
  });
}

describe('findSpanish', () => {
  it('flags Spanish text', () => {
    expect(findSpanish('Elige la opción correcta.')).not.toBeNull();
    expect(findSpanish('Se emplea para hábitos y rutinas')).not.toBeNull();
    expect(findSpanish('Escribe el presente simple para rutinas')).not.toBeNull();
  });

  it('accepts English text and allowlisted loanwords', () => {
    expect(findSpanish('Choose the clearest, most professional option.')).toBeNull();
    expect(findSpanish('Add -s/-es in the third person, e.g. "she works".')).toBeNull();
    expect(findSpanish('Update your résumé before the café meeting; the USA team, per se, makes hay.')).toBeNull();
  });
});

describe('learner-facing content is English only', () => {
  it('guide Markdown contains no Spanish', () => {
    const findings = listFiles(join(ROOT, 'content'), ['.md']).flatMap((path) =>
      lineFindings(path, readFileSync(path, 'utf8'), 'prose'),
    );
    expect(findings).toEqual([]);
  });

  it('structured practice content and guide manifest contain no Spanish', () => {
    const strings: Array<{ path: string; text: string }> = [];
    collectStrings(practiceContent, 'practiceContent', strings);
    collectStrings(guideManifest, 'guideManifest', strings);
    const findings = strings.flatMap(({ path, text }) => {
      const match = findSpanish(text);
      return match ? [`${path} "${match}" → ${text}`] : [];
    });
    expect(findings).toEqual([]);
  });

  it('application source contains no Spanish UI text', () => {
    const findings = listFiles(join(ROOT, 'app'), ['.ts', '.tsx'])
      .filter((path) => !SOURCE_EXCLUSIONS.some((pattern) => pattern.test(path)))
      .flatMap((path) => lineFindings(path, readFileSync(path, 'utf8'), 'code'));
    expect(findings).toEqual([]);
  });
});
