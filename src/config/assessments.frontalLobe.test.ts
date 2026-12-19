// Frontal Lobe in the second registry (config/assessments.ts) used by /category/:category.
import { createElement } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';

vi.mock('@/components/layout/Header', () => ({ Header: () => null }));
vi.mock('@/components/layout/Footer', () => ({ Footer: () => null }));

import {
  ASSESSMENT_CATEGORIES,
  assessments,
  getAssessmentsByCategory,
} from './assessments';
import CategoryBrowser from '@/pages/CategoryBrowser';

const COGNITIVE = 'Cognitive Assessment';

describe('config: Frontal Lobe entry', () => {
  const entry = assessments.find((a) => a.name === 'Frontal Lobe');

  it('is registered under Cognitive Assessment with the camelCase route id', () => {
    expect(entry).toBeDefined();
    expect(entry?.id).toBe('frontalLobe');
    expect(entry?.category).toBe(COGNITIVE);
    expect(ASSESSMENT_CATEGORIES.COGNITIVE).toBe(COGNITIVE);
  });

  it('sits directly after Lobar Functions and is listed by category', () => {
    const ids = assessments.map((a) => a.id);
    expect(ids.indexOf('frontalLobe')).toBe(ids.indexOf('lobar-functions') + 1);
    expect(getAssessmentsByCategory(COGNITIVE).map((a) => a.id)).toContain('frontalLobe');
  });

  it('has no invented card metadata, and every other entry keeps its metadata', () => {
    expect(entry?.abbreviation).toBe('');
    expect(entry?.duration).toBe('');
    expect(entry?.items).toBe(0);
    expect(entry?.description).toBe('');
    expect(entry?.subcategory).toBe('Executive Function');
    for (const a of assessments.filter((x) => x.id !== 'frontalLobe')) {
      expect(a.abbreviation, a.id).not.toBe('');
      expect(a.duration, a.id).not.toBe('');
    }
  });

  it('keeps ids unique', () => {
    const ids = assessments.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('CategoryBrowser /category/Cognitive%20Assessment', () => {
  afterEach(() => cleanup());

  const Probe = () => createElement('div', { 'data-testid': 'loc' }, useLocation().pathname);

  it('shows Frontal Lobe, without a Pro lock, and opens /assessment/frontalLobe', () => {
    render(
      createElement(
        MemoryRouter,
        { initialEntries: ['/category/Cognitive%20Assessment'] },
        createElement(Probe),
        createElement(
          Routes,
          null,
          createElement(Route, { path: '/category/:category', element: createElement(CategoryBrowser) }),
        ),
      ),
    );

    const heading = screen.getByRole('heading', { name: 'Frontal Lobe', level: 3 });
    const card = heading.closest('div.group') as HTMLElement;
    expect(card).not.toBeNull();
    expect(card.textContent).not.toMatch(/\bPro\b/);
    expect(card.textContent).not.toContain('FL');
    expect(card.textContent).not.toContain('min');
    expect(card.textContent).not.toContain('items');
    expect(card.textContent).toContain('Executive Function');

    fireEvent.click(card.querySelector('button') as HTMLButtonElement);
    expect(screen.getByTestId('loc').textContent).toBe('/assessment/frontalLobe');
  });
});
