import { readFileSync } from 'fs';
import { join } from 'path';
import { guideManifest, type GuideChapterManifest, type GuideModuleId, type GuideModuleManifest } from '../data/guide-manifest';
import { parseMarkdown, type Section } from './markdown';

export class GuideContentError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'GuideContentError';
  }
}

export interface GuideChapterContent {
  moduleId: GuideModuleId;
  slug: string;
  title: string;
  h1: string;
  html: string;
  sections: Section[];
}

export function validateGuideManifest(manifest: readonly GuideModuleManifest[] = guideManifest): void {
  const issues: string[] = [];
  const moduleIds = new Set<string>();
  const directories = new Set<string>();

  for (const learningModule of manifest) {
    if (moduleIds.has(learningModule.id)) {
      issues.push(`Duplicate module: "${learningModule.id}".`);
    }
    moduleIds.add(learningModule.id);

    if (directories.has(learningModule.directory)) {
      issues.push(`Duplicate guide directory: "${learningModule.directory}".`);
    }
    directories.add(learningModule.directory);

    if (learningModule.chapters.length === 0) {
      issues.push(`Module "${learningModule.id}" has no chapters.`);
    }

    const slugs = new Set<string>();
    const files = new Set<string>();
    for (const chapter of learningModule.chapters) {
      if (slugs.has(chapter.slug)) {
        issues.push(`Duplicate chapter slug in "${learningModule.id}": "${chapter.slug}".`);
      }
      slugs.add(chapter.slug);

      if (files.has(chapter.file)) {
        issues.push(`Duplicate chapter file in "${learningModule.id}": "${chapter.file}".`);
      }
      files.add(chapter.file);

      if (!chapter.title.trim()) {
        issues.push(`Chapter without a title in "${learningModule.id}": "${chapter.slug}".`);
      }
    }
  }

  if (issues.length > 0) {
    throw new GuideContentError(`Invalid guide manifest:\n- ${issues.join('\n- ')}`);
  }
}

export function getGuideModule(
  moduleId: string,
  manifest: readonly GuideModuleManifest[] = guideManifest,
): GuideModuleManifest | undefined {
  return manifest.find((learningModule) => learningModule.id === moduleId);
}

export function findGuideChapter(
  moduleId: string,
  slug: string,
  manifest: readonly GuideModuleManifest[] = guideManifest,
): { module: GuideModuleManifest; chapter: GuideChapterManifest } | undefined {
  const learningModule = getGuideModule(moduleId, manifest);
  const chapter = learningModule?.chapters.find((item) => item.slug === slug);
  return learningModule && chapter ? { module: learningModule, chapter } : undefined;
}

export function loadGuideChapter(
  moduleId: string,
  slug: string,
  manifest: readonly GuideModuleManifest[] = guideManifest,
  root: string = process.cwd(),
): GuideChapterContent {
  const found = findGuideChapter(moduleId, slug, manifest);
  if (!found) {
    throw new GuideContentError(`Unregistered chapter: ${moduleId}/${slug}.`);
  }

  const { module: learningModule, chapter } = found;
  const filePath = join(root, learningModule.directory, chapter.file);

  let content: string;
  try {
    content = readFileSync(filePath, 'utf-8');
  } catch {
    throw new GuideContentError(`Missing chapter file: ${filePath}.`);
  }

  const anchors = new Map(Object.entries(chapter.anchors ?? {}));
  const { sections, html } = parseMarkdown(content, anchors);
  const where = `${learningModule.id}/${chapter.slug}`;

  const h1 = sections.find((section) => section.level === 1);
  if (!h1) {
    throw new GuideContentError(`Chapter ${where} has no H1 heading.`);
  }

  const headingTitles = new Set(sections.map((section) => section.title));
  for (const heading of Object.keys(chapter.anchors ?? {})) {
    if (!headingTitles.has(heading)) {
      throw new GuideContentError(`Anchor in ${where} points to a missing heading: "${heading}".`);
    }
  }

  const seenIds = new Set<string>();
  for (const section of sections) {
    if (seenIds.has(section.id)) {
      throw new GuideContentError(`Duplicate anchor in ${where}: "${section.id}".`);
    }
    seenIds.add(section.id);
  }

  return {
    moduleId: learningModule.id,
    slug: chapter.slug,
    title: chapter.title,
    h1: h1.title,
    html,
    sections,
  };
}
