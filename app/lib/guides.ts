export type GuideConfig = {
  directory: string;
  title: string;
  subtitle: string;
  eyebrow: string;
  includeAppendix?: boolean;
  navLinks: Array<{
    href: string;
    label: string;
  }>;
};

export const guideConfigs: Record<string, GuideConfig> = {
  b1b2: {
    directory: 'b1-b2',
    title: 'Guia B1-B2 organizada para estudiar por bloques',
    subtitle:
      'La guia ahora prioriza una ruta de estudio visible: primero el mapa general, despues los modulos y al final el detalle completo de cada tema.',
    eyebrow: 'B1-B2',
    navLinks: [
      { href: '/', label: 'Practicar' },
      { href: '/reference/guides/c1-c2', label: 'Guia C1-C2' },
      { href: '/reference/guides/software-engineering', label: 'Ingles para software engineering' },
    ],
  },
  advanced: {
    directory: 'c1-c2',
    title: 'Guia C1-C2 con recorrido claro y repaso por modulos',
    subtitle:
      'Pensada para estudiar estructuras avanzadas sin perderte en un documento largo: primero orientacion, luego navegacion por modulos y despues lectura profunda.',
    eyebrow: 'C1-C2',
    includeAppendix: true,
    navLinks: [
      { href: '/', label: 'Practicar' },
      { href: '/reference/guides/b1-b2', label: 'Guia B1-B2' },
      { href: '/reference/guides/software-engineering', label: 'Ingles para software engineering' },
    ],
  },
  softwareEngineering: {
    directory: 'software-engineering',
    title: 'Ingles para software engineering con enfoque de estudio practico',
    subtitle:
      'La informacion se presenta como un plan de estudio operativo: detecta modulos prioritarios, entra al bloque correcto y usa el articulo completo como referencia de trabajo.',
    eyebrow: 'Software Engineering',
    navLinks: [
      { href: '/', label: 'Practicar' },
      { href: '/reference/guides/b1-b2', label: 'Guia B1-B2' },
      { href: '/reference/guides/c1-c2', label: 'Guia C1-C2' },
    ],
  },
};