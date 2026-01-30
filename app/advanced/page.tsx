import { readFileSync } from 'fs';
import { join } from 'path';
import Link from 'next/link';

interface Section {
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

function parseMarkdown(content: string) {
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
      processedLines.push('</table>');
      inTable = false;
      tableRowCount = 0;
    }
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Detectar títulos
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
      // Tabla
      closeList();
      if (!inTable) {
        processedLines.push('<table>');
        inTable = true;
        tableRowCount = 0;
      }
      const cells = trimmed.split('|').map(c => c.trim()).filter(c => c);
      if (cells.length > 0) {
        const isHeaderRow = cells.some(c => c.match(/^-+$/));
        if (isHeaderRow) {
          // Es la fila de separador, no la procesamos
        } else {
          // La primera fila (tableRowCount === 0) es el header
          const tag = tableRowCount === 0 ? 'th' : 'td';
          const rowContent = cells.map(cell => 
            `<${tag}>${processInlineMarkdown(cell)}</${tag}>`
          ).join('');
          processedLines.push(`<tr>${rowContent}</tr>`);
          tableRowCount++;
        }
      }
    } else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      // Lista con viñetas
      closeTable();
      if (!inList || listType !== 'ul') {
        closeList();
        processedLines.push('<ul>');
        inList = true;
        listType = 'ul';
      }
      const listItem = trimmed.substring(2);
      processedLines.push(`<li>${processInlineMarkdown(listItem)}</li>`);
    } else if (/^\d+\.\s/.test(trimmed)) {
      // Lista numerada
      closeTable();
      if (!inList || listType !== 'ol') {
        closeList();
        processedLines.push('<ol>');
        inList = true;
        listType = 'ol';
      }
      const listItem = trimmed.replace(/^\d+\.\s/, '');
      processedLines.push(`<li>${processInlineMarkdown(listItem)}</li>`);
    } else if (trimmed === '') {
      closeTable();
      closeList();
      processedLines.push('<br />');
    } else {
      // Texto normal
      closeTable();
      closeList();
      processedLines.push(`<p>${processInlineMarkdown(line)}</p>`);
    }
  }

  closeTable();
  closeList();

  return { sections, html: processedLines.join('\n') };
}

export default function AdvancedGuide() {
  const filePath = join(process.cwd(), 'guide-avanced.md');
  const fileContent = readFileSync(filePath, 'utf-8');
  const { sections, html } = parseMarkdown(fileContent);

  // Filtrar solo las secciones principales (PARTE I, PARTE II, etc.)
  const mainSections = sections.filter(s => 
    s.level === 1 && (
      s.title.startsWith('PARTE ') || 
      s.title.startsWith('ÍNDICE') ||
      s.title.startsWith('RESUMEN FINAL') ||
      s.title.startsWith('Guía Completa')
    )
  );

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link 
            href="/" 
            className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
          >
            ← Volver a la guía B1-B2
          </Link>
        </div>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Índice lateral */}
          <aside className="lg:w-64 lg:sticky lg:top-8 lg:h-screen lg:overflow-y-auto">
            <nav className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h2 className="text-xl font-bold mb-4 text-gray-800">Índice</h2>
              <ul className="space-y-2">
                {mainSections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-blue-600 hover:text-blue-800 hover:underline text-sm block py-1"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Contenido principal */}
          <main className="flex-1 max-w-4xl">
            <article 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: html }}
              style={{
                fontSize: '18px',
                lineHeight: '1.8',
                color: '#1f2937',
              }}
            />
          </main>
        </div>
      </div>
    </div>
  );
}

