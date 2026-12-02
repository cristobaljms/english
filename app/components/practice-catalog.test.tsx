import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { practiceContent } from '@/app/data/practice-content';

import { PracticeCatalog } from './practice-catalog';

const softwareSections = practiceContent.sections.filter((section) => section.moduleId === 'software-engineering');
const c1ModuleSections = softwareSections
  .filter((section) => section.level === 'C1')
  .map((section) => ({ ...section, moduleId: 'c1' }));

describe('PracticeCatalog in the mixed Software Engineering module', () => {
  it('lists every section and filters by level and topic', () => {
    render(<PracticeCatalog sections={softwareSections} topics={practiceContent.topics} />);
    expect(screen.getAllByRole('link', { name: 'View section' })).toHaveLength(16);

    fireEvent.change(screen.getByLabelText('Level'), { target: { value: 'C1' } });
    fireEvent.change(screen.getByLabelText('Topic'), { target: { value: 'software-architecture' } });

    expect(screen.getByText('Defending architecture trade-offs')).toBeTruthy();
    expect(screen.queryByText('Explaining system flows')).toBeNull();
  });

  it('offers only the levels used by its sections', () => {
    render(<PracticeCatalog sections={softwareSections} topics={practiceContent.topics} />);
    const options = Array.from((screen.getByLabelText('Level') as HTMLSelectElement).options).map((option) => option.value);
    expect(options).toEqual(['', 'B2', 'C1']);
  });
});

describe('PracticeCatalog in a single-level CEFR module', () => {
  it('hides the level filter and keeps direct links to each section', () => {
    render(<PracticeCatalog sections={c1ModuleSections} topics={practiceContent.topics} />);

    expect(screen.queryByLabelText('Level')).toBeNull();
    expect(screen.getByLabelText('Topic')).toBeTruthy();
    const links = screen.getAllByRole('link', { name: 'View section' });
    expect(links).toHaveLength(c1ModuleSections.length);
    expect(links[0].getAttribute('href')).toBe(`/practice/${c1ModuleSections[0].slug}`);
  });
});

describe('PracticeCatalog empty state', () => {
  it('shows an empty state for a topic with no sections and clears filters', () => {
    const singleSection = softwareSections.filter((section) => section.level === 'B2' && section.topicId === 'agile-communication');
    render(<PracticeCatalog sections={singleSection} topics={practiceContent.topics} />);

    fireEvent.change(screen.getByLabelText('Topic'), { target: { value: 'code-review' } });
    expect(screen.getByText('No sections match these filters')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(screen.getAllByRole('link', { name: 'View section' })).toHaveLength(singleSection.length);
  });
});
