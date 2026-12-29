import { createElement } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';

vi.mock('@/components/layout/Header', () => ({ Header: () => null }));
vi.mock('@/components/layout/Footer', () => ({ Footer: () => null }));

import { ASSESSMENT_CATEGORIES, assessments, getAssessmentsByCategory } from './assessments';
import CategoryBrowser from '@/pages/CategoryBrowser';

describe('config: Lumbar Puncture Triage entry', () => {
  const entry = assessments.find((a) => a.id === 'lumbar-puncture-triage');

  it('is registered under Psychiatric Assessment', () => {
    expect(entry).toBeDefined();
    expect(entry?.name).toBe('Lumbar Puncture Triage');
    expect(entry?.category).toBe(ASSESSMENT_CATEGORIES.PSYCHIATRIC);
    expect(getAssessmentsByCategory(ASSESSMENT_CATEGORIES.PSYCHIATRIC).map((a) => a.id)).toContain(
      'lumbar-puncture-triage',
    );
  });
});

describe('CategoryBrowser psychiatric listing', () => {
  afterEach(() => cleanup());

  const Probe = () => createElement('div', { 'data-testid': 'loc' }, useLocation().pathname);

  it('opens /assessment/lumbar-puncture-triage from Psychiatric Assessment', () => {
    render(
      createElement(
        MemoryRouter,
        { initialEntries: ['/category/Psychiatric%20Assessment'] },
        createElement(Probe),
        createElement(
          Routes,
          null,
          createElement(Route, { path: '/category/:category', element: createElement(CategoryBrowser) }),
        ),
      ),
    );

    const heading = screen.getByRole('heading', { name: 'Lumbar Puncture Triage', level: 3 });
    const card = heading.closest('div.group') as HTMLElement;
    fireEvent.click(card.querySelector('button') as HTMLButtonElement);
    expect(screen.getByTestId('loc').textContent).toBe('/assessment/lumbar-puncture-triage');
  });
});
