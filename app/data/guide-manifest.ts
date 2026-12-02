export type GuideModuleId = 'b1' | 'b2' | 'c1' | 'c2' | 'software-engineering';

export interface GuideChapterManifest {
  slug: string;
  file: string;
  title: string;
  practice?: boolean;
  anchors?: Readonly<Record<string, string>>;
}

export interface GuideModuleManifest {
  id: GuideModuleId;
  directory: string;
  title: string;
  description: string;
  chapters: readonly GuideChapterManifest[];
}

export const guideManifest: readonly GuideModuleManifest[] = [
  {
    id: 'b1',
    directory: 'content/b1',
    title: 'B1',
    description: 'Tiempos básicos, modales, voz pasiva, condicionales y estructuras esenciales.',
    chapters: [
      { slug: 'introduccion-e-indice', file: '00-introduccion-e-indice.md', title: 'Introducción e índice' },
      { slug: 'tiempos-verbales-basicos', practice: true, file: '01-tiempos-verbales-basicos.md', title: 'Tiempos verbales básicos' },
      { slug: 'modales-basicos', practice: true, file: '02-modales-basicos.md', title: 'Modales básicos' },
      { slug: 'voz-pasiva', practice: true, file: '03-voz-pasiva.md', title: 'Voz pasiva' },
      { slug: 'condicionales-basicos', practice: true, file: '04-condicionales-basicos.md', title: 'Condicionales básicos' },
      { slug: 'relative-clauses-basicas', practice: true, file: '05-relative-clauses-basicas.md', title: 'Relative clauses básicas' },
      {
        slug: 'gerundios-e-infinitivos-basicos', practice: true,
        file: '06-gerundios-e-infinitivos-basicos.md',
        title: 'Gerundios e infinitivos básicos',
      },
    ],
  },
  {
    id: 'b2',
    directory: 'content/b2',
    title: 'B2',
    description: 'Tiempos avanzados, modales de deducción, reported speech, conectores y referencia rápida.',
    chapters: [
      { slug: 'tiempos-verbales-avanzados', practice: true, file: '01-tiempos-verbales-avanzados.md', title: 'Tiempos verbales avanzados' },
      { slug: 'modales-avanzados', practice: true, file: '02-modales-avanzados.md', title: 'Modales avanzados' },
      { slug: 'condicionales-avanzados', practice: true, file: '03-condicionales-avanzados.md', title: 'Condicionales avanzados' },
      { slug: 'relative-clauses-avanzadas', practice: true, file: '04-relative-clauses-avanzadas.md', title: 'Relative clauses avanzadas' },
      { slug: 'reported-speech', practice: true, file: '05-reported-speech.md', title: 'Reported speech' },
      { slug: 'wish-if-only', practice: true, file: '06-wish-if-only.md', title: 'Wish e if only' },
      {
        slug: 'gerundios-e-infinitivos-avanzados', practice: true,
        file: '07-gerundios-e-infinitivos-avanzados.md',
        title: 'Gerundios e infinitivos avanzados',
      },
      { slug: 'conectores', practice: true, file: '08-conectores.md', title: 'Conectores' },
      {
        slug: 'tablas-comparativas-y-referencia-rapida',
        file: '09-tablas-comparativas-y-referencia-rapida.md',
        title: 'Tablas comparativas y referencia rápida',
      },
      { slug: 'errores-comunes', file: '10-errores-comunes.md', title: 'Errores comunes' },
      { slug: 'diccionario', file: '11-diccionario.md', title: 'Diccionario' },
      { slug: 'resumen-final', file: '12-resumen-final.md', title: 'Resumen final' },
    ],
  },
  {
    id: 'c1',
    directory: 'content/c1',
    title: 'C1',
    description: 'Estructuras avanzadas, modales complejos, reported speech avanzado y discourse markers.',
    chapters: [
      { slug: 'introduccion-e-indice', file: '00-introduccion-e-indice.md', title: 'Introducción e índice' },
      { slug: 'estructuras-avanzadas', practice: true, file: '01-estructuras-avanzadas.md', title: 'Estructuras avanzadas' },
      { slug: 'modales-avanzados', practice: true, file: '02-modales-avanzados.md', title: 'Modales avanzados' },
      { slug: 'reported-speech-avanzado', practice: true, file: '03-reported-speech-avanzado.md', title: 'Reported speech avanzado' },
      { slug: 'relative-clauses-avanzadas', practice: true, file: '04-relative-clauses-avanzadas.md', title: 'Relative clauses avanzadas' },
      {
        slug: 'gerundios-e-infinitivos-avanzados', practice: true,
        file: '05-gerundios-e-infinitivos-avanzados.md',
        title: 'Gerundios e infinitivos avanzados',
      },
      {
        slug: 'discourse-markers-y-conectores-avanzados', practice: true,
        file: '06-discourse-markers-y-conectores-avanzados.md',
        title: 'Discourse markers y conectores avanzados',
      },
    ],
  },
  {
    id: 'c2',
    directory: 'content/c2',
    title: 'C2',
    description: 'Phrasal verbs, idioms, registro y estilo, pronunciación y resumen final.',
    chapters: [
      { slug: 'phrasal-verbs-avanzados', practice: true, file: '01-phrasal-verbs-avanzados.md', title: 'Phrasal verbs avanzados' },
      { slug: 'idioms-y-expresiones', practice: true, file: '02-idioms-y-expresiones.md', title: 'Idioms y expresiones' },
      { slug: 'registro-y-estilo', practice: true, file: '03-registro-y-estilo.md', title: 'Registro y estilo' },
      { slug: 'errores-comunes-c1-c2', file: '04-errores-comunes-c1-c2.md', title: 'Errores comunes C1-C2' },
      { slug: 'resumen-final', file: '05-resumen-final.md', title: 'Resumen final' },
      {
        slug: 'apendice-contracciones-conexiones-y-reducciones', practice: true,
        file: '06-apendice-contracciones-conexiones-y-reducciones.md',
        title: 'Apéndice: contracciones, conexiones y reducciones',
      },
    ],
  },
  {
    id: 'software-engineering',
    directory: 'content/software-engineering',
    title: 'Software Engineering',
    description: 'Terminología técnica, comunicación agile, arquitectura, small talk y escenarios de trabajo.',
    chapters: [
      { slug: 'introduccion-e-indice', file: '00-introduccion-e-indice.md', title: 'Introducción e índice' },
      { slug: 'terminologia-tecnica-y-jerga', practice: true, file: '01-terminologia-tecnica-y-jerga.md', title: 'Terminología técnica y jerga' },
      { slug: 'comunicacion-agile', practice: true, file: '02-comunicacion-agile.md', title: 'Comunicación agile' },
      { slug: 'arquitectura-y-flujos-logicos', practice: true, file: '03-arquitectura-y-flujos-logicos.md', title: 'Arquitectura y flujos lógicos' },
      { slug: 'small-talk', practice: true, file: '04-small-talk.md', title: 'Small talk' },
      { slug: 'gramatica-academica-compleja', practice: true, file: '05-gramatica-academica-compleja.md', title: 'Gramática académica compleja' },
      {
        slug: 'escenarios-operaciones-y-producto', practice: true,
        file: '06-escenarios-operaciones-y-producto.md',
        title: 'Escenarios: operaciones y producto',
      },
      {
        slug: 'escenarios-entrevistas-y-frases', practice: true,
        file: '07-escenarios-entrevistas-y-frases.md',
        title: 'Escenarios: entrevistas y frases',
      },
    ],
  },
];
