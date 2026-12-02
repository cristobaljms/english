import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

export interface Section {
  id: string;
  title: string;
  level: number;
}

export interface GuideChapter {
  id: string;
  title: string;
  preview: string;
  html: string;
  sections: Section[];
}

export function readGuideContent(directory: string): string {
  const guideDirectory = join(process.cwd(), 'content', directory);
  return readdirSync(guideDirectory)
    .filter((fileName) => fileName.endsWith('.md'))
    .sort()
    .map((fileName) => readFileSync(join(guideDirectory, fileName), 'utf-8'))
    .join('\n');
}

function getGuideFiles(directory: string): string[] {
  const guideDirectory = join(process.cwd(), 'content', directory);
  return readdirSync(guideDirectory)
    .filter((fileName) => fileName.endsWith('.md'))
    .sort();
}

function generateId(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function processInlineMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>');
}

function stripMarkdown(text: string): string {
  return text
    .replace(/^#+\s+/gm, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/`(.*?)`/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/^[-*]\s+/gm, '')
    .replace(/^\d+\.\s+/gm, '')
    .replace(/\[(.*?)\]\((.*?)\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function getChapterPreview(content: string, fallbackTitle: string): string {
  const previewLine = content
    .split('\n')
    .map((line) => line.trim())
    .find((line) => line && !line.startsWith('#') && line !== '---' && !line.startsWith('|'));

  if (!previewLine) {
    return `Resumen rapido de ${fallbackTitle.toLowerCase()}.`;
  }

  const preview = stripMarkdown(previewLine);
  if (preview.length <= 140) {
    return preview;
  }

  return `${preview.slice(0, 137).trimEnd()}...`;
}

export function parseMarkdown(content: string) {
  const lines = content.split('\n');
  const sections: Section[] = [];
  const processedLines: string[] = [];
  let inTable = false;
  let inList = false;
  let listType: 'ul' | 'ol' | null = null;
  let tableRowCount = 0;

  function closeList() {
    if (inList && listType) {
      processedLines.push(`</${listType}>`);
      inList = false;
      listType = null;
    }
  }

  function closeTable() {
    if (inTable) {
      processedLines.push('</table></div>');
      inTable = false;
      tableRowCount = 0;
    }
  }

  for (const line of lines) {
    const trimmed = line.trim();

    if (line.startsWith('# ')) {
      closeTable();
      closeList();
      const title = line.substring(2).trim();
      const id = generateId(title);
      sections.push({ id, title, level: 1 });
      processedLines.push(`<h1 id="${id}">${processInlineMarkdown(title)}</h1>`);
    } else if (line.startsWith('## ')) {
      closeTable();
      closeList();
      const title = line.substring(3).trim();
      const id = generateId(title);
      sections.push({ id, title, level: 2 });
      processedLines.push(`<h2 id="${id}">${processInlineMarkdown(title)}</h2>`);
    } else if (line.startsWith('### ')) {
      closeTable();
      closeList();
      const title = line.substring(4).trim();
      const id = generateId(title);
      sections.push({ id, title, level: 3 });
      processedLines.push(`<h3 id="${id}">${processInlineMarkdown(title)}</h3>`);
    } else if (line.startsWith('#### ')) {
      closeTable();
      closeList();
      const title = line.substring(5).trim();
      const id = generateId(title);
      sections.push({ id, title, level: 4 });
      processedLines.push(`<h4 id="${id}">${processInlineMarkdown(title)}</h4>`);
    } else if (trimmed === '---') {
      closeTable();
      closeList();
      processedLines.push('<hr />');
    } else if (trimmed.startsWith('|')) {
      closeList();
      if (!inTable) {
        processedLines.push('<div class="table-scroll" role="region" aria-label="Tabla desplazable" tabindex="0"><table>');
        inTable = true;
        tableRowCount = 0;
      }

      const cells = trimmed.split('|').map((cell) => cell.trim()).filter(Boolean);
      if (cells.length > 0) {
        const isHeaderRow = cells.some((cell) => cell.match(/^-+$/));
        if (!isHeaderRow) {
          const tag = tableRowCount === 0 ? 'th' : 'td';
          const rowContent = cells
            .map((cell) => `<${tag}>${processInlineMarkdown(cell)}</${tag}>`)
            .join('');
          processedLines.push(`<tr>${rowContent}</tr>`);
          tableRowCount++;
        }
      }
    } else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      closeTable();
      if (!inList || listType !== 'ul') {
        closeList();
        processedLines.push('<ul>');
        inList = true;
        listType = 'ul';
      }
      processedLines.push(`<li>${processInlineMarkdown(trimmed.substring(2))}</li>`);
    } else if (/^\d+\.\s/.test(trimmed)) {
      closeTable();
      if (!inList || listType !== 'ol') {
        closeList();
        processedLines.push('<ol>');
        inList = true;
        listType = 'ol';
      }
      processedLines.push(`<li>${processInlineMarkdown(trimmed.replace(/^\d+\.\s/, ''))}</li>`);
    } else if (trimmed === '') {
      closeTable();
      closeList();
      processedLines.push('<br />');
    } else {
      closeTable();
      closeList();
      processedLines.push(`<p>${processInlineMarkdown(line)}</p>`);
    }
  }

  closeTable();
  closeList();

  return { sections, html: processedLines.join('\n') };
}

export function readGuideChapters(directory: string): GuideChapter[] {
  const guideDirectory = join(process.cwd(), 'content', directory);

  return getGuideFiles(directory).map((fileName) => {
    const content = readFileSync(join(guideDirectory, fileName), 'utf-8');
    const { sections, html } = parseMarkdown(content);
    const chapterTitle = sections.find((section) => section.level === 1)?.title ?? fileName;

    return {
      id: sections.find((section) => section.level === 1)?.id ?? generateId(fileName),
      title: chapterTitle,
      preview: getChapterPreview(content, chapterTitle),
      html,
      sections,
    };
  });
}

export function buildGuide(directory: string) {
  const chapters = readGuideChapters(directory);

  return {
    chapters,
    sections: chapters.flatMap((chapter) => chapter.sections),
    html: chapters.map((chapter) => chapter.html).join('\n'),
  };
}

export function getMainSections(sections: Section[], includeAppendix = false): Section[] {
  return sections.filter((section) =>
    section.level === 1 &&
    (
      section.title.startsWith('PARTE ') ||
      section.title.startsWith('ÍNDICE') ||
      section.title.startsWith('RESUMEN FINAL') ||
      section.title.startsWith('Guía Completa') ||
      (includeAppendix && section.title.startsWith('APÉNDICE'))
    )
  );
}