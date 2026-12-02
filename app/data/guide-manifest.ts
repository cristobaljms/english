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
    description: 'Core tenses, modals, the passive voice, conditionals, and essential structures.',
    chapters: [
      { slug: 'introduction-and-index', file: '00-introduction-and-index.md', title: 'Introduction and index' },
      { slug: 'basic-verb-tenses', practice: true, file: '01-basic-verb-tenses.md', title: 'Basic verb tenses' },
      { slug: 'basic-modals', practice: true, file: '02-basic-modals.md', title: 'Basic modals' },
      { slug: 'passive-voice', practice: true, file: '03-passive-voice.md', title: 'Passive voice' },
      { slug: 'basic-conditionals', practice: true, file: '04-basic-conditionals.md', title: 'Basic conditionals' },
      { slug: 'basic-relative-clauses', practice: true, file: '05-basic-relative-clauses.md', title: 'Basic relative clauses' },
      {
        slug: 'basic-gerunds-and-infinitives', practice: true,
        file: '06-basic-gerunds-and-infinitives.md',
        title: 'Basic gerunds and infinitives',
      },
    ],
  },
  {
    id: 'b2',
    directory: 'content/b2',
    title: 'B2',
    description: 'Advanced tenses, modals of deduction, reported speech, connectors, and a quick reference.',
    chapters: [
      { slug: 'advanced-verb-tenses', practice: true, file: '01-advanced-verb-tenses.md', title: 'Advanced verb tenses' },
      { slug: 'advanced-modals', practice: true, file: '02-advanced-modals.md', title: 'Advanced modals' },
      { slug: 'advanced-conditionals', practice: true, file: '03-advanced-conditionals.md', title: 'Advanced conditionals' },
      { slug: 'advanced-relative-clauses', practice: true, file: '04-advanced-relative-clauses.md', title: 'Advanced relative clauses' },
      { slug: 'reported-speech', practice: true, file: '05-reported-speech.md', title: 'Reported speech' },
      { slug: 'wish-if-only', practice: true, file: '06-wish-if-only.md', title: 'Wish and if only' },
      {
        slug: 'advanced-gerunds-and-infinitives', practice: true,
        file: '07-advanced-gerunds-and-infinitives.md',
        title: 'Advanced gerunds and infinitives',
      },
      { slug: 'connectors', practice: true, file: '08-connectors.md', title: 'Connectors' },
      {
        slug: 'comparison-tables-and-quick-reference',
        file: '09-comparison-tables-and-quick-reference.md',
        title: 'Comparison tables and quick reference',
      },
      { slug: 'common-mistakes', file: '10-common-mistakes.md', title: 'Common mistakes' },
      { slug: 'vocabulary', file: '11-vocabulary.md', title: 'Vocabulary' },
      { slug: 'final-summary', file: '12-final-summary.md', title: 'Final summary' },
    ],
  },
  {
    id: 'c1',
    directory: 'content/c1',
    title: 'C1',
    description: 'Advanced structures, complex modals, advanced reported speech, and discourse markers.',
    chapters: [
      { slug: 'introduction-and-index', file: '00-introduction-and-index.md', title: 'Introduction and index' },
      { slug: 'advanced-structures', practice: true, file: '01-advanced-structures.md', title: 'Advanced structures' },
      { slug: 'advanced-modals', practice: true, file: '02-advanced-modals.md', title: 'Advanced modals' },
      { slug: 'advanced-reported-speech', practice: true, file: '03-advanced-reported-speech.md', title: 'Advanced reported speech' },
      { slug: 'advanced-relative-clauses', practice: true, file: '04-advanced-relative-clauses.md', title: 'Advanced relative clauses' },
      {
        slug: 'advanced-gerunds-and-infinitives', practice: true,
        file: '05-advanced-gerunds-and-infinitives.md',
        title: 'Advanced gerunds and infinitives',
      },
      {
        slug: 'discourse-markers-and-advanced-connectors', practice: true,
        file: '06-discourse-markers-and-advanced-connectors.md',
        title: 'Discourse markers and advanced connectors',
      },
    ],
  },
  {
    id: 'c2',
    directory: 'content/c2',
    title: 'C2',
    description: 'Phrasal verbs, idioms, register and style, pronunciation, and a final summary.',
    chapters: [
      { slug: 'advanced-phrasal-verbs', practice: true, file: '01-advanced-phrasal-verbs.md', title: 'Advanced phrasal verbs' },
      { slug: 'idioms-and-expressions', practice: true, file: '02-idioms-and-expressions.md', title: 'Idioms and expressions' },
      { slug: 'register-and-style', practice: true, file: '03-register-and-style.md', title: 'Register and style' },
      { slug: 'common-mistakes-c1-c2', file: '04-common-mistakes-c1-c2.md', title: 'Common mistakes C1-C2' },
      { slug: 'final-summary', file: '05-final-summary.md', title: 'Final summary' },
      {
        slug: 'appendix-contractions-linking-and-reductions', practice: true,
        file: '06-appendix-contractions-linking-and-reductions.md',
        title: 'Appendix: contractions, linking, and reductions',
      },
    ],
  },
  {
    id: 'software-engineering',
    directory: 'content/software-engineering',
    title: 'Software Engineering',
    description: 'Technical terminology, agile communication, architecture, small talk, and workplace scenarios.',
    chapters: [
      { slug: 'introduction-and-index', file: '00-introduction-and-index.md', title: 'Introduction and index' },
      { slug: 'technical-terminology-and-jargon', practice: true, file: '01-technical-terminology-and-jargon.md', title: 'Technical terminology and jargon' },
      { slug: 'agile-communication', practice: true, file: '02-agile-communication.md', title: 'Agile communication' },
      { slug: 'architecture-and-logical-flows', practice: true, file: '03-architecture-and-logical-flows.md', title: 'Architecture and logical flows' },
      { slug: 'small-talk', practice: true, file: '04-small-talk.md', title: 'Small talk' },
      { slug: 'complex-academic-grammar', practice: true, file: '05-complex-academic-grammar.md', title: 'Complex academic grammar' },
      {
        slug: 'scenarios-operations-and-product', practice: true,
        file: '06-scenarios-operations-and-product.md',
        title: 'Scenarios: operations and product',
      },
      {
        slug: 'scenarios-interviews-and-phrases', practice: true,
        file: '07-scenarios-interviews-and-phrases.md',
        title: 'Scenarios: interviews and phrases',
      },
    ],
  },
];
