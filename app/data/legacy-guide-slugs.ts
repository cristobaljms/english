import type { GuideModuleId } from './guide-manifest';

// Former chapter slugs kept only to redirect previously published URLs.
export const legacyGuideSlugs: Readonly<Record<GuideModuleId, Readonly<Record<string, string>>>> = {
  b1: {
    'introduccion-e-indice': 'introduction-and-index',
    'tiempos-verbales-basicos': 'basic-verb-tenses',
    'modales-basicos': 'basic-modals',
    'voz-pasiva': 'passive-voice',
    'condicionales-basicos': 'basic-conditionals',
    'relative-clauses-basicas': 'basic-relative-clauses',
    'gerundios-e-infinitivos-basicos': 'basic-gerunds-and-infinitives',
  },
  b2: {
    'tiempos-verbales-avanzados': 'advanced-verb-tenses',
    'modales-avanzados': 'advanced-modals',
    'condicionales-avanzados': 'advanced-conditionals',
    'relative-clauses-avanzadas': 'advanced-relative-clauses',
    'gerundios-e-infinitivos-avanzados': 'advanced-gerunds-and-infinitives',
    'conectores': 'connectors',
    'tablas-comparativas-y-referencia-rapida': 'comparison-tables-and-quick-reference',
    'errores-comunes': 'common-mistakes',
    'diccionario': 'vocabulary',
    'resumen-final': 'final-summary',
  },
  c1: {
    'introduccion-e-indice': 'introduction-and-index',
    'estructuras-avanzadas': 'advanced-structures',
    'modales-avanzados': 'advanced-modals',
    'reported-speech-avanzado': 'advanced-reported-speech',
    'relative-clauses-avanzadas': 'advanced-relative-clauses',
    'gerundios-e-infinitivos-avanzados': 'advanced-gerunds-and-infinitives',
    'discourse-markers-y-conectores-avanzados': 'discourse-markers-and-advanced-connectors',
  },
  c2: {
    'phrasal-verbs-avanzados': 'advanced-phrasal-verbs',
    'idioms-y-expresiones': 'idioms-and-expressions',
    'registro-y-estilo': 'register-and-style',
    'errores-comunes-c1-c2': 'common-mistakes-c1-c2',
    'resumen-final': 'final-summary',
    'apendice-contracciones-conexiones-y-reducciones': 'appendix-contractions-linking-and-reductions',
  },
  'software-engineering': {
    'introduccion-e-indice': 'introduction-and-index',
    'terminologia-tecnica-y-jerga': 'technical-terminology-and-jargon',
    'comunicacion-agile': 'agile-communication',
    'arquitectura-y-flujos-logicos': 'architecture-and-logical-flows',
    'gramatica-academica-compleja': 'complex-academic-grammar',
    'escenarios-operaciones-y-producto': 'scenarios-operations-and-product',
    'escenarios-entrevistas-y-frases': 'scenarios-interviews-and-phrases',
  },
};
