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
      issues.push(`Módulo duplicado: "${learningModule.id}".`);
    }
    moduleIds.add(learningModule.id);

    if (directories.has(learningModule.directory)) {
      issues.push(`Directorio de guía duplicado: "${learningModule.directory}".`);
    }
    directories.add(learningModule.directory);

    if (learningModule.chapters.length === 0) {
      issues.push(`El módulo "${learningModule.id}" no tiene capítulos.`);
    }

    const slugs = new Set<string>();
    const files = new Set<string>();
    for (const chapter of learningModule.chapters) {
      if (slugs.has(chapter.slug)) {
        issues.push(`Slug de capítulo duplicado en "${learningModule.id}": "${chapter.slug}".`);
      }
      slugs.add(chapter.slug);

      if (files.has(chapter.file)) {
        issues.push(`Archivo de capítulo duplicado en "${learningModule.id}": "${chapter.file}".`);
      }
      files.add(chapter.file);

      if (!chapter.title.trim()) {
        issues.push(`Capítulo sin título en "${learningModule.id}": "${chapter.slug}".`);
      }
    }
  }

  if (issues.length > 0) {
    throw new GuideContentError(`Manifest de guías inválido:\n- ${issues.join('\n- ')}`);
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
    throw new GuideContentError(`Capítulo no registrado: ${moduleId}/${slug}.`);
  }

  const { module: learningModule, chapter } = found;
  const filePath = join(root, learningModule.directory, chapter.file);

  let content: string;
  try {
    content = readFileSync(filePath, 'utf-8');
  } catch {
    throw new GuideContentError(`Archivo de capítulo ausente: ${filePath}.`);
  }

  const anchors = new Map(Object.entries(chapter.anchors ?? {}));
  const { sections, html } = parseMarkdown(content, anchors);
  const where = `${learningModule.id}/${chapter.slug}`;

  const h1 = sections.find((section) => section.level === 1);
  if (!h1) {
    throw new GuideContentError(`El capítulo ${where} no tiene encabezado H1.`);
  }

  const headingTitles = new Set(sections.map((section) => section.title));
  for (const heading of Object.keys(chapter.anchors ?? {})) {
    if (!headingTitles.has(heading)) {
      throw new GuideContentError(`Anchor de ${where} apunta a un encabezado inexistente: "${heading}".`);
    }
  }

  const seenIds = new Set<string>();
  for (const section of sections) {
    if (seenIds.has(section.id)) {
      throw new GuideContentError(`Anchor duplicado en ${where}: "${section.id}".`);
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
