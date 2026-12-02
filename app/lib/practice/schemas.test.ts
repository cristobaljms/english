import { describe, expect, it } from 'vitest';

import { loadPracticeContent } from './schemas';

function validModules() {
  return [
    { id: 'b1', slug: 'b1', title: 'B1', description: 'B1 practice', kind: 'cefr', level: 'B1', order: 1, version: 1 },
    { id: 'b2', slug: 'b2', title: 'B2', description: 'B2 practice', kind: 'cefr', level: 'B2', order: 2, version: 1 },
    { id: 'c1', slug: 'c1', title: 'C1', description: 'C1 practice', kind: 'cefr', level: 'C1', order: 3, version: 1 },
    { id: 'c2', slug: 'c2', title: 'C2', description: 'C2 practice', kind: 'cefr', level: 'C2', order: 4, version: 1 },
    {
      id: 'software-engineering',
      slug: 'software-engineering',
      title: 'Software Engineering',
      description: 'Professional practice',
      kind: 'domain',
      order: 5,
      version: 1,
    },
  ];
}

function validContent() {
  return {
    modules: validModules(),
    topics: [
      {
        id: 'code-review',
        slug: 'code-review',
        title: 'Code review',
        description: 'Review practice',
        version: 1,
      },
    ],
    references: [
      {
        id: 'review-guide',
        moduleId: 'software-engineering',
        chapterSlug: 'agile-communication',
        anchorId: '3-code-review-feedback',
        title: 'Review guide',
        summary: 'A short guide',
        version: 1,
      },
    ],
    sections: [
      {
        id: 'review-b2',
        slug: 'review-b2',
        title: 'Review B2',
        description: 'Practice reviews',
        moduleId: 'software-engineering',
        level: 'B2',
        topicId: 'code-review',
        objectives: ['Give feedback'],
        estimatedMinutes: 10,
        exerciseIds: ['review-b2-01'],
        referenceIds: ['review-guide'],
        version: 1,
      },
    ],
    exercises: [
      {
        id: 'review-b2-01',
        sectionId: 'review-b2',
        type: 'multiple-choice',
        instruction: 'Choose',
        prompt: 'Prompt',
        options: [
          { id: 'option-a', text: 'A' },
          { id: 'option-b', text: 'B' },
        ],
        correctOptionId: 'option-a',
        explanation: 'Because A',
        points: 100,
        tags: ['feedback'],
        referenceIds: ['review-guide'],
        version: 1,
      },
    ],
  };
}

describe('loadPracticeContent', () => {
  it('loads valid content', () => {
    expect(loadPracticeContent(validContent()).sections).toHaveLength(1);
  });

  it('rejects duplicate identifiers', () => {
    const content = validContent();
    content.topics.push({ ...content.topics[0] });
    expect(() => loadPracticeContent(content)).toThrow('duplicate value');
  });

  it('rejects missing relationships', () => {
    const content = validContent();
    content.sections[0].referenceIds = ['missing-guide'];
    expect(() => loadPracticeContent(content)).toThrow('missing reference');
  });

  it('rejects exercises without a valid answer', () => {
    const content = validContent();
    content.exercises[0].correctOptionId = 'option-c';
    expect(() => loadPracticeContent(content)).toThrow('invalid correct option');
  });

  it('accepts a section in a CEFR module with the same level', () => {
    const content = validContent();
    content.sections[0].moduleId = 'b2';
    content.sections[0].level = 'B2';
    expect(loadPracticeContent(content).sections[0].moduleId).toBe('b2');
  });

  it('rejects a section whose level differs from its CEFR module', () => {
    const content = validContent();
    content.sections[0].moduleId = 'b2';
    content.sections[0].level = 'C1';
    expect(() => loadPracticeContent(content)).toThrow(
      'Section "review-b2" declares level C1 but module "b2" is B2',
    );
  });

  it('accepts mixed levels inside the domain module', () => {
    const content = validContent();
    const section = { ...content.sections[0], id: 'review-c1', slug: 'review-c1', level: 'C1' as const };
    content.sections.push(section);
    content.exercises.push({ ...content.exercises[0], id: 'review-c1-01', sectionId: 'review-c1' });
    content.sections[1].exerciseIds = ['review-c1-01'];
    expect(loadPracticeContent(content).sections.map((item) => item.level)).toEqual(['B2', 'C1']);
  });

  it('rejects a section that references a missing module', () => {
    const content = validContent();
    content.sections[0].moduleId = 'missing-module';
    expect(() => loadPracticeContent(content)).toThrow('references missing module "missing-module"');
  });

  it('rejects content without exactly one module per CEFR level', () => {
    const content = validContent();
    content.modules = content.modules.filter((module) => module.id !== 'b1');
    expect(() => loadPracticeContent(content)).toThrow('Module level B1: expected exactly one CEFR module');
  });

  it('rejects content without exactly one domain module', () => {
    const content = validContent();
    content.modules = content.modules.filter((module) => module.kind !== 'domain');
    expect(() => loadPracticeContent(content)).toThrow('expected exactly one domain module, found 0');
  });

  it('rejects duplicate module identifiers', () => {
    const content = validContent();
    content.modules[1].id = 'b1';
    expect(() => loadPracticeContent(content)).toThrow('duplicate value');
  });

  it('rejects CEFR modules without a level', () => {
    const content = validContent();
    content.modules[0] = { ...content.modules[0], level: undefined } as never;
    expect(() => loadPracticeContent(content)).toThrow('Invalid practice content');
  });

  it('accepts grammar topics in CEFR modules', () => {
    const content = validContent();
    content.topics.push({
      id: 'verb-tenses',
      slug: 'verb-tenses',
      title: 'Verb tenses',
      description: 'Present and past forms',
      version: 1,
    });
    content.sections[0].moduleId = 'b1';
    content.sections[0].level = 'B1';
    content.sections[0].topicId = 'verb-tenses';
    expect(loadPracticeContent(content).topics).toHaveLength(2);
  });
});
