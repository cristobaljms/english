import Link from 'next/link';
import { getMainSections, parseMarkdown, readGuideContent } from '../lib/markdown';

export default function AdvancedGuide() {
  const fileContent = readGuideContent('c1-c2');
  const { sections, html } = parseMarkdown(fileContent);
  const mainSections = getMainSections(sections, true);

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
          <span className="mx-2 text-gray-300">|</span>
          <Link
            href="/software-engineering"
            className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
          >
            Inglés para ingeniería de software →
          </Link>
        </div>
        <div className="flex flex-col lg:flex-row gap-8">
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
