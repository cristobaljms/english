import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { practiceContent } from '@/app/data/practice-content';

import { PracticeCatalog } from './practice-catalog';

describe('PracticeCatalog', () => {
  it('lists sections and filters by level and topic', () => {
    render(<PracticeCatalog sections={practiceContent.sections} topics={practiceContent.topics} />);
    expect(screen.getAllByRole('link', { name: 'Ver sección' })).toHaveLength(6);

    fireEvent.change(screen.getByLabelText('Nivel'), { target: { value: 'C1' } });
    fireEvent.change(screen.getByLabelText('Tópico'), { target: { value: 'software-architecture' } });

    expect(screen.getByText('Defending architecture trade-offs')).toBeTruthy();
    expect(screen.queryByText('Explaining system flows')).toBeNull();
  });

  it('shows an empty state and clears filters', () => {
    const onlyB2 = practiceContent.sections.filter((section) => section.level === 'B2');
    render(<PracticeCatalog sections={onlyB2} topics={practiceContent.topics} />);

    fireEvent.change(screen.getByLabelText('Nivel'), { target: { value: 'C1' } });
    expect(screen.getByText('No hay secciones con esos filtros')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Limpiar filtros' }));
    expect(screen.getAllByRole('link', { name: 'Ver sección' })).toHaveLength(3);
  });
});
