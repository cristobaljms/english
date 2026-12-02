export const GUIDES_HOME_HREF = '/reference/guides';

export function guideModuleHref(moduleId: string): string {
  return `${GUIDES_HOME_HREF}/${moduleId}`;
}

export function guideChapterHref(moduleId: string, chapterSlug: string): string {
  return `${guideModuleHref(moduleId)}/${chapterSlug}`;
}
