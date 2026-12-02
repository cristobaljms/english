import { describe, expect, it } from 'vitest';

import { practiceContent } from '@/app/data/practice-content';

import { getModuleSections, getModuleTopics, getSectionLevels, hasMixedLevels } from './catalog';

describe('practice catalog helpers', () => {
  const softwareSections = getModuleSections(practiceContent.sections, 'software-engineering');

  it('selects only the sections of the requested module', () => {
    expect(softwareSections).toHaveLength(16);
    expect(getModuleSections(practiceContent.sections, 'c1')).toHaveLength(13);
    expect(getModuleSections(practiceContent.sections, 'c2')).toHaveLength(11);
  });

  it('lists only the topics used by the module sections', () => {
    const topicIds = getModuleTopics(practiceContent.topics, softwareSections).map((topic) => topic.id);
    expect(topicIds).toEqual(['se-technical-terminology', 'se-team-small-talk', 'se-clear-grammar', 'se-operations-product', 'se-interviews', 'agile-communication', 'code-review', 'software-architecture']);
  });

  it('reports the levels in order and whether they are mixed', () => {
    expect(getSectionLevels(softwareSections)).toEqual(['B2', 'C1']);
    expect(hasMixedLevels(softwareSections)).toBe(true);
    expect(hasMixedLevels(softwareSections.filter((section) => section.level === 'C1'))).toBe(false);
  });
});
