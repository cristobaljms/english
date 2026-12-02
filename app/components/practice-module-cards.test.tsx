import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { practiceContent } from '@/app/data/practice-content';

import { PracticeModuleCards } from './practice-module-cards';

describe('PracticeModuleCards', () => {
  it('links each module to its own route with its section count', () => {
    render(<PracticeModuleCards modules={practiceContent.modules} sections={practiceContent.sections} />);

    const links = screen.getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/modules/b1',
      '/modules/b2',
      '/modules/c1',
      '/modules/c2',
      '/modules/software-engineering',
    ]);
    expect(screen.getByRole('link', { name: /Software Engineering/ }).textContent).toContain('6 secciones');
    expect(document.querySelector('a[href="/modules/b1"]')?.textContent).toContain('9 secciones');
  });
});
