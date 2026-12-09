import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CatatoniaExplanatoryNote } from './CatatoniaExplanatoryNote';
import { CatatoniaAssessment } from './CatatoniaAssessment';
import { LanguageProvider } from '@/contexts/LanguageContext';

const collapse = (value: string) => value.replace(/\s+/g, ' ').trim();
const source = readFileSync(resolve(process.cwd(), 'src/data/catatoniaExplanatoryNote.txt'), 'utf8');

describe('CatatoniaExplanatoryNote', () => {
  it('renders the anchored card with its title', () => {
    const { container } = render(<CatatoniaExplanatoryNote />);
    const section = container.querySelector('#catatonia-explanatory-note');
    expect(section).not.toBeNull();
    expect(screen.getByRole('heading', { level: 3, name: 'Explanatory note' })).toBeInTheDocument();
  });

  it('renders key headings, table text and the takeaway label', () => {
    render(<CatatoniaExplanatoryNote />);
    expect(screen.getByRole('heading', { level: 4, name: 'What does catatonia look like?' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 4, name: 'Malignant catatonia' })).toBeInTheDocument();
    expect(screen.getByText('Lorazepam challenge (1–2 mg IV)')).toBeInTheDocument();
    expect(screen.getByText('The simplest way to remember it:').tagName).toBe('STRONG');
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });

  it('renders two real tables with column headers', () => {
    render(<CatatoniaExplanatoryNote />);
    const tables = screen.getAllByRole('table');
    expect(tables).toHaveLength(2);
    expect(within(tables[0]).getAllByRole('columnheader').map(h => h.textContent)).toEqual(['Feature', 'Simple explanation']);
    expect(within(tables[1]).getAllByRole('columnheader').map(h => h.textContent)).toEqual(['Intervention', 'Purpose']);
    expect(within(tables[0]).getAllByRole('columnheader').every(h => h.getAttribute('scope') === 'col')).toBe(true);
    expect(within(tables[0]).getAllByRole('row')).toHaveLength(10);
    expect(within(tables[1]).getAllByRole('row')).toHaveLength(7);
  });

  it('renders every source line verbatim', () => {
    const { container } = render(<CatatoniaExplanatoryNote />);
    // Table cells have no whitespace between them in textContent, so join cells per row.
    const rendered = collapse(
      Array.from(container.querySelectorAll('h3, h4, p, li, tr'))
        .map(el =>
          el.tagName === 'TR'
            ? Array.from(el.children).map(cell => cell.textContent).join(' ')
            : el.textContent,
        )
        .join('\n'),
    );
    const lines = source
      .split(/\r?\n/)
      .map(line => collapse(line.replace(/^\* /, '').replace(/\t/g, ' ')))
      .filter(Boolean);
    expect(lines.length).toBeGreaterThan(30);
    const missing = lines.filter(line => !rendered.includes(line));
    expect(missing).toEqual([]);
    expect(rendered).toContain('another person’s words');
  });

  it('appears on the Catatonia assessment page', () => {
    const { container } = render(
      <LanguageProvider>
        <CatatoniaAssessment />
      </LanguageProvider>,
    );
    expect(container.querySelector('#catatonia-explanatory-note')).not.toBeNull();
  });
});
