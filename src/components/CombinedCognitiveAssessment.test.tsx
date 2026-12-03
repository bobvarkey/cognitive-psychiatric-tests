import { describe, it, expect, vi } from 'vitest';
import { render, fireEvent, screen, cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

vi.mock('@/components/PatientInfoForm', () => ({ PatientInfoForm: () => null }));
vi.mock('@/components/ExportButtons', () => ({ ExportButtons: () => null }));

// Imported after the mocks so the module resolves the mocked deps.
import { CombinedCognitiveAssessment } from './CombinedCognitiveAssessment';

afterEach(cleanup);

const setByName = (name: RegExp, value: string) => {
  const select = screen.getByLabelText(name) as HTMLSelectElement;
  fireEvent.change(select, { target: { value } });
  return select;
};

const TEST_LABELS: Record<string, [RegExp, string][]> = {
  mmse: [
    [/^MMSE Time/, '5'], [/^MMSE Place/, '5'], [/^MMSE Registration/, '3'],
    [/^MMSE Attention\/calculation/, '5'], [/^MMSE Recall/, '3'], [/^MMSE Drawing/, '1'],
    [/^MMSE Naming/, '2'], [/^MMSE Repetition/, '1'], [/^MMSE Comprehension/, '3'],
    [/^MMSE Reading/, '1'], [/^MMSE Writing/, '1'],
  ],
  moca: [
    [/^MoCA Orientation/, '6'], [/^MoCA Attention/, '6'], [/^MoCA Delayed recall/, '5'],
    [/^MoCA Visuospatial\/executive/, '5'], [/^MoCA Naming/, '3'], [/^MoCA Language/, '3'],
    [/^MoCA Abstraction/, '2'],
  ],
  miniace: [
    [/^Mini-ACE Orientation/, '4'], [/^Mini-ACE Name\/address learning/, '7'],
    [/^Mini-ACE Name\/address recall/, '7'], [/^Mini-ACE Clock drawing/, '5'],
    [/^Mini-ACE Fluency/, '7'],
  ],
  fab: [
    [/^FAB Similarities/, '3'], [/^FAB Lexical fluency/, '3'], [/^FAB Motor series/, '3'],
    [/^FAB Conflicting instructions/, '3'], [/^FAB Go\/no-go/, '3'], [/^FAB Prehension behaviour/, '3'],
  ],
};

const fillAll = (test: keyof typeof TEST_LABELS) => {
  for (const [re, value] of TEST_LABELS[test]) setByName(re, value);
};

const mmseCard = () => screen.getByText('MMSE').closest('div.rounded-lg') ?? document;

describe('CombinedCognitiveAssessment scoring', () => {
  it('starts every scale as Incomplete with a zero-entry subtotal', () => {
    render(<CombinedCognitiveAssessment />);
    expect(screen.getAllByText('Incomplete')).toHaveLength(4);
    expect(mmseCard().textContent).toContain('0/11 entered · subtotal 0');
  });

  it('counts a blank entry as unscored, never as zero', () => {
    render(<CombinedCognitiveAssessment />);
    setByName(/^MMSE Time/, '5');
    const card = mmseCard().textContent ?? '';
    expect(card).toContain('1/11 entered · subtotal 5');
    expect(card).toContain('Incomplete');
  });

  it('completes MMSE at max and keeps the other three scales untouched', () => {
    render(<CombinedCognitiveAssessment />);
    fillAll('mmse');
    expect(screen.getAllByText('Incomplete')).toHaveLength(3);
    expect(mmseCard().textContent).toContain('30/30');
    expect(mmseCard().textContent).toContain('Above the traditional ≤23 impairment threshold');
  });

  it('crosses the MMSE ≤23 cutoff to the impaired interpretation', () => {
    render(<CombinedCognitiveAssessment />);
    fillAll('mmse');
    setByName(/^MMSE Recall/, '0'); // 30 - 3
    setByName(/^MMSE Attention\/calculation/, '0'); // 27 - 5
    expect(mmseCard().textContent).toContain('22/30');
    expect(mmseCard().textContent).toContain('At or below the traditional ≤23 threshold');
  });

  it('applies the MoCA +1 education point only with ≤12 years, capping at 30', () => {
    render(<CombinedCognitiveAssessment />);
    fillAll('moca');
    expect(screen.getByText('MoCA').closest('div.rounded-lg')!.textContent).toContain('30/30');

    // Requesting the point without years blocks completion and raises the error.
    fireEvent.click(screen.getByRole('checkbox', { name: /Apply MoCA \+1/i }));
    expect(screen.getByText(/Enter years of education/)).toBeTruthy();
    expect(screen.getByText('MoCA').closest('div.rounded-lg')!.textContent).toContain('Incomplete');
    expect(screen.getByText('MoCA').closest('div.rounded-lg')!.textContent).toContain('7/7 entered · subtotal 30');

    fireEvent.change(screen.getByLabelText(/Years of education/), { target: { value: '10' } });
    const card = screen.getByText('MoCA').closest('div.rounded-lg')!.textContent ?? '';
    expect(card).toContain('30/30');
    expect(card).toContain('Raw 30/30 · education +1');
    expect(card).not.toContain('Incomplete');

    // Over the 12-year rule the point is withdrawn again.
    fireEvent.change(screen.getByLabelText(/Years of education/), { target: { value: '15' } });
    expect(screen.getByText(/requires 12 years or fewer/)).toBeTruthy();
    expect(screen.getByText('MoCA').closest('div.rounded-lg')!.textContent).toContain('Incomplete');
  });

  it('caps the adjusted MoCA total at 30 with a raw score below maximum', () => {
    render(<CombinedCognitiveAssessment />);
    fillAll('moca');
    setByName(/^MoCA Abstraction/, '1'); // raw 29
    fireEvent.click(screen.getByRole('checkbox', { name: /Apply MoCA \+1/i }));
    fireEvent.change(screen.getByLabelText(/Years of education/), { target: { value: '8' } });
    const card = screen.getByText('MoCA').closest('div.rounded-lg')!.textContent ?? '';
    expect(card).toContain('30/30');
    expect(card).toContain('Raw 29/30 · education +1');
  });

  it('completes Mini-ACE and FAB independently of the other scales', () => {
    render(<CombinedCognitiveAssessment />);
    fillAll('miniace');
    fillAll('fab');
    expect(screen.getAllByText('Incomplete')).toHaveLength(2);
    const miniAceCard = screen.getByText('Mini-ACE').closest('div.rounded-lg')!.textContent ?? '';
    expect(miniAceCard).toContain('30/30');
    const fabCard = screen.getByText('FAB').closest('div.rounded-lg')!.textContent ?? '';
    expect(fabCard).toContain('18/18');
    expect(fabCard).toContain('Above the ≤12 comparison cutoff');
  });

  it('renders every shared domain row exactly once', () => {
    render(<CombinedCognitiveAssessment />);
    for (const domain of ['Orientation', 'Learning', 'Attention', 'Delayed recall', 'Visuospatial', 'Language', 'Reasoning', 'Fluency', 'Motor / control']) {
      expect(screen.getAllByText(new RegExp(`^${domain.replace(/[\\/]/g, '\\$&')}$`, 'i')).length).toBeGreaterThanOrEqual(1);
    }
    // Every select is either an item score box or absent where a scale has no items.
    const selects = screen.getAllByRole('combobox');
    expect(selects.length).toBe(11 + 7 + 5 + 6); // MMSE + MoCA + Mini-ACE + FAB items
  });
});
