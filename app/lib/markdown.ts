export interface Section {
  id: string;
  title: string;
  level: number;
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

export function parseMarkdown(content: string, anchorOverrides: ReadonlyMap<string, string> = new Map()) {
  const lines = content.split('\n');
  const sections: Section[] = [];
  const processedLines: string[] = [];
  let inTable = false;
  let inList = false;
  let listType: 'ul' | 'ol' | null = null;
  let tableRowCount = 0;
  const usedIds = new Set<string>();

  function resolveId(title: string): string {
    const override = anchorOverrides.get(title);
    if (override) {
      usedIds.add(override);
      return override;
    }

    const base = generateId(title);
    let id = base;
    for (let occurrence = 2; usedIds.has(id); occurrence += 1) {
      id = `${base}-${occurrence}`;
    }
    usedIds.add(id);
    return id;
  }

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
      const id = resolveId(title);
      sections.push({ id, title, level: 1 });
      processedLines.push(`<h1 id="${id}">${processInlineMarkdown(title)}</h1>`);
    } else if (line.startsWith('## ')) {
      closeTable();
      closeList();
      const title = line.substring(3).trim();
      const id = resolveId(title);
      sections.push({ id, title, level: 2 });
      processedLines.push(`<h2 id="${id}">${processInlineMarkdown(title)}</h2>`);
    } else if (line.startsWith('### ')) {
      closeTable();
      closeList();
      const title = line.substring(4).trim();
      const id = resolveId(title);
      sections.push({ id, title, level: 3 });
      processedLines.push(`<h3 id="${id}">${processInlineMarkdown(title)}</h3>`);
    } else if (line.startsWith('#### ')) {
      closeTable();
      closeList();
      const title = line.substring(5).trim();
      const id = resolveId(title);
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
