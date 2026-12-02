import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { practiceContent } from '@/app/data/practice-content';
import { referenceHref } from '@/app/lib/guide-links';

import { PracticeRunner } from './practice-runner';

describe('PracticeRunner', () => {
  it('runs an exercise, shows feedback and supports a clean repeat', () => {
    const sourceSection = practiceContent.sections[0];
    const exercise = practiceContent.exercises.find(
      (candidate) => candidate.id === sourceSection.exerciseIds[0],
    );
    expect(exercise?.type).toBe('multiple-choice');
    if (!exercise || exercise.type !== 'multiple-choice') return;
    const section = { ...sourceSection, exerciseIds: [exercise.id] };
    const references = practiceContent.references.filter((reference) =>
      section.referenceIds.includes(reference.id),
    );
    const correctOption = exercise.options.find((option) => option.id === exercise.correctOptionId);
    expect(correctOption).toBeDefined();
    if (!correctOption) return;

    render(<PracticeRunner section={section} exercises={[exercise]} references={references} />);
    fireEvent.click(screen.getByRole('button', { name: 'Start 1 exercise' }));
    expect(screen.getByText('Exercise 1 of 1')).toBeTruthy();

    fireEvent.click(screen.getByLabelText(correctOption.text));
    fireEvent.click(screen.getByRole('button', { name: 'Check answer' }));
    expect(screen.getByRole('status').textContent).toContain('Correct answer');

    fireEvent.click(screen.getByRole('button', { name: 'See results' }));
    expect(screen.getByText('100% accuracy')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Repeat section' }));
    expect(screen.getByText('Exercise 1 of 1')).toBeTruthy();
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('opens theory references from the feedback in a new tab at their guide anchor', () => {
    const exercise = practiceContent.exercises.find((candidate) => candidate.id === practiceContent.sections[0].exerciseIds[0]);
    expect(exercise).toBeDefined();
    if (!exercise) return;
    const section = { ...practiceContent.sections[0], exerciseIds: [exercise.id] };
    const references = practiceContent.references.filter((reference) => exercise.referenceIds.includes(reference.id));
    expect(references.length).toBeGreaterThan(0);

    render(<PracticeRunner section={section} exercises={[exercise]} references={references} />);
    fireEvent.click(screen.getByRole('button', { name: `Start 1 exercise` }));

    if (exercise.type === 'multiple-choice') {
      fireEvent.click(screen.getByLabelText(exercise.options[0].text));
    } else {
      fireEvent.change(screen.getByRole('textbox'), { target: { value: 'wrong answer' } });
    }
    fireEvent.click(screen.getByRole('button', { name: 'Check answer' }));

    const reference = references[0];
    const link = screen.getByRole('link', { name: `${reference.title} ↗` });
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('href')).toBe(referenceHref(reference));
    expect(link.getAttribute('href')).toMatch(/^\/reference\/guides\/[^#]+#.+/);
  });
});
