import { describe, expect, it } from 'vitest';

import { loadPracticeContent } from './schemas';

function validContent() {
  return {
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
        slug: 'review-guide',
        title: 'Review guide',
        summary: 'A short guide',
        content: '# Review',
        version: 1,
      },
    ],
    sections: [
      {
        id: 'review-b2',
        slug: 'review-b2',
        title: 'Review B2',
        description: 'Practice reviews',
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
});
