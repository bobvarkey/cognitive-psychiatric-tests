import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';

vi.mock('@/components/PatientInfoForm', () => ({ PatientInfoForm: () => null }));

import { FrontalBedsideChecklist } from './FrontalBedsideChecklist';
import LobarFunctionsAssessment from './LobarFunctionsAssessment';
import { LanguageProvider } from '@/contexts/LanguageContext';

const TITLE = 'Practical Bedside Frontal Lobe Examination Checklist';
const count = () => screen.getByTestId('frontal-positive-count');
const domain = (name: string) => screen.getByRole('group', { name });
const checkbox = (name: string) => screen.getByRole('checkbox', { name });
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));
const observations = () => screen.getByLabelText('Additional observations and clinical impression') as HTMLTextAreaElement;
const fabItem = (name: string) => screen.getByRole('radiogroup', { name });

let writeText: ReturnType<typeof vi.fn>;
beforeEach(() => {
  writeText = vi.fn(() => Promise.resolve());
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
});
afterEach(() => {
  cleanup();
  window.location.hash = '';
});

describe('FrontalBedsideChecklist', () => {
  it('renders the anchored sections, heading, intro and starting counters', () => {
    const { container } = render(<FrontalBedsideChecklist />);
    expect(container.querySelector('section#frontal-bedside-checklist')).not.toBeNull();
    expect(container.querySelector('section#frontal-fab')).not.toBeNull();
    expect(screen.getByRole('heading', { name: TITLE })).toBeInTheDocument();
    expect(
      screen.getByText('Select the positive clinical findings. Brief definitions and bedside examination methods are included for clinical reference.'),
    ).toBeInTheDocument();
    expect(screen.getByText('Frontal lobe clinical assessment')).toBeInTheDocument();
    expect(count()).toHaveTextContent('0');
    expect(screen.getByText('Positive findings selected')).toBeInTheDocument();
    expect(within(domain('1. Behaviour and motivation')).getByText('0/11')).toBeInTheDocument();
    expect(within(domain('2. Executive functions')).getByText('0/12')).toBeInTheDocument();
    expect(within(domain('11. Pseudobulbar manifestations')).getByText('0/4')).toBeInTheDocument();
    expect(screen.getAllByRole('checkbox')).toHaveLength(76);
    expect(screen.getByText('Bilateral corticobulbar pathways')).toBeInTheDocument();
    expect(screen.getByText('Broca’s aphasia')).toBeInTheDocument();
  });

  it('toggles findings and updates domain and header counters', () => {
    render(<FrontalBedsideChecklist />);
    fireEvent.click(checkbox('Apathy'));
    fireEvent.click(checkbox('Moria'));
    expect(count()).toHaveTextContent('2');
    expect(within(domain('1. Behaviour and motivation')).getByText('2/11')).toBeInTheDocument();
    expect(checkbox('Apathy')).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(checkbox('Apathy'));
    expect(count()).toHaveTextContent('1');
    expect(within(domain('1. Behaviour and motivation')).getByText('1/11')).toBeInTheDocument();
  });

  it('toggles from the label text (whole row is clickable)', () => {
    render(<FrontalBedsideChecklist />);
    fireEvent.click(screen.getByText('Reduced motivation and goal-directed activity.'));
    expect(checkbox('Apathy')).toHaveAttribute('aria-checked', 'true');
    expect(count()).toHaveTextContent('1');
  });

  it('shows the empty summary, then findings grouped by domain', () => {
    render(<FrontalBedsideChecklist />);
    expect(screen.getByText('No positive findings selected.')).toBeInTheDocument();
    fireEvent.click(checkbox('Anosmia'));
    fireEvent.click(checkbox('Apathy'));
    expect(screen.queryByText('No positive findings selected.')).toBeNull();
    const summary = screen.getByRole('region', { name: 'Clinical findings summary' });
    const lines = Array.from(summary.querySelectorAll('p, li')).map((n) => n.textContent);
    expect(lines).toEqual(['Behaviour and motivation', 'Apathy', 'Olfactory dysfunction', 'Anosmia']);
  });

  it('hides and shows explanations', () => {
    render(<FrontalBedsideChecklist />);
    const def = 'Reduced motivation and goal-directed activity.';
    expect(screen.getByText(def)).toBeInTheDocument();
    click('Hide explanations');
    expect(screen.queryByText(def)).toBeNull();
    expect(screen.getByText('Apathy')).toBeInTheDocument();
    click('Show explanations');
    expect(screen.getByText(def)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Hide explanations' })).toBeInTheDocument();
  });

  it('generates a deterministic impression and leaves text alone when nothing is selected', () => {
    render(<FrontalBedsideChecklist />);
    fireEvent.change(observations(), { target: { value: 'keep me' } });
    click('Generate clinical impression');
    expect(observations().value).toBe('keep me');

    fireEvent.click(checkbox('Apathy'));
    fireEvent.click(checkbox('Abulia'));
    fireEvent.click(checkbox('Grasp reflex'));
    click('Generate clinical impression');
    expect(observations().value).toBe(
      [
        'Behaviour and motivation (Orbitofrontal and medial frontal circuits): 2/11 positive',
        'Frontal release signs (Frontal disinhibition and diffuse cerebral dysfunction): 1/5 positive',
      ].join('\n'),
    );
    expect(writeText).not.toHaveBeenCalled();
  });

  it('copies the exact plain-text report (singular, plural, observations) and shows Copied', async () => {
    render(<FrontalBedsideChecklist />);
    click('Copy clinical report');
    await waitFor(() => expect(writeText).toHaveBeenCalledTimes(1));
    expect(writeText.mock.calls[0][0]).toBe(`${TITLE}\nTotal/score: 0 positive findings`);
    expect(await screen.findByRole('button', { name: 'Copied' })).toBeInTheDocument();

    fireEvent.click(checkbox('Apathy'));
    await waitFor(() => expect(screen.getByRole('button', { name: 'Copy clinical report' })).toBeInTheDocument(), { timeout: 3000 });
    click('Copy clinical report');
    await waitFor(() => expect(writeText).toHaveBeenCalledTimes(2));
    expect(writeText.mock.calls[1][0]).toBe(`${TITLE}\nBehaviour and motivation: Apathy\nTotal/score: 1 positive finding`);

    fireEvent.click(checkbox('Moria'));
    fireEvent.click(checkbox('Anosmia'));
    fireEvent.change(observations(), { target: { value: '  Reduced speech  ' } });
    await waitFor(() => expect(screen.getByRole('button', { name: 'Copy clinical report' })).toBeInTheDocument(), { timeout: 3000 });
    click('Copy clinical report');
    await waitFor(() => expect(writeText).toHaveBeenCalledTimes(3));
    expect(writeText.mock.calls[2][0]).toBe(
      [
        TITLE,
        'Behaviour and motivation: Apathy, Moria',
        'Olfactory dysfunction: Anosmia',
        'Total/score: 3 positive findings',
        'Additional observations: Reduced speech',
      ].join('\n'),
    );
  });

  it('Reset clears findings and observations but keeps the explanations toggle', () => {
    render(<FrontalBedsideChecklist />);
    click('Hide explanations');
    fireEvent.click(checkbox('Apathy'));
    fireEvent.change(observations(), { target: { value: 'note' } });
    click('Reset');
    expect(count()).toHaveTextContent('0');
    expect(observations().value).toBe('');
    expect(screen.getByText('No positive findings selected.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Show explanations' })).toBeInTheDocument();
  });

  describe('FAB card', () => {
    it('shows its heading, subtitle, items and an empty total', () => {
      render(<FrontalBedsideChecklist />);
      expect(screen.getByRole('heading', { name: 'Frontal Assessment Battery (FAB)' })).toBeInTheDocument();
      expect(screen.getByText('An additional standardized quantitative assessment of frontal executive dysfunction.')).toBeInTheDocument();
      expect(screen.getByText('FAB total score')).toBeInTheDocument();
      expect(screen.getByTestId('frontal-fab-total')).toHaveTextContent('– / 18');
      expect(screen.getByText('0/6 assessed')).toBeInTheDocument();
      for (const [h, t] of [
        ['1. Conceptualization', 'Similarities'],
        ['2. Mental flexibility', 'Lexical fluency'],
        ['3. Motor programming', 'Luria fist-edge-palm sequence'],
        ['4. Sensitivity to interference', 'Conflicting instructions'],
        ['5. Inhibitory control', 'Go/No-Go test'],
        ['6. Environmental autonomy', 'Prehension behaviour'],
      ]) {
        expect(screen.getByRole('heading', { name: h })).toBeInTheDocument();
        expect(screen.getByText(t)).toBeInTheDocument();
      }
      expect(within(fabItem('1. Conceptualization')).getAllByRole('radio').map((r) => r.textContent)).toEqual(['0', '1', '2', '3']);
    });

    it('sums scores, counts assessed items and clears on re-click', () => {
      render(<FrontalBedsideChecklist />);
      const score = (item: string, n: number) =>
        fireEvent.click(within(fabItem(item)).getByRole('radio', { name: String(n) }));
      score('1. Conceptualization', 2);
      expect(screen.getByTestId('frontal-fab-total')).toHaveTextContent('2 / 18');
      expect(screen.getByText('1/6 assessed')).toBeInTheDocument();
      score('2. Mental flexibility', 3);
      expect(screen.getByTestId('frontal-fab-total')).toHaveTextContent('5 / 18');
      score('1. Conceptualization', 1);
      expect(screen.getByTestId('frontal-fab-total')).toHaveTextContent('4 / 18');
      expect(within(fabItem('1. Conceptualization')).getByRole('radio', { name: '1' })).toHaveAttribute('aria-checked', 'true');
      expect(within(fabItem('1. Conceptualization')).getByRole('radio', { name: '2' })).toHaveAttribute('aria-checked', 'false');
      score('1. Conceptualization', 1);
      score('2. Mental flexibility', 3);
      expect(screen.getByTestId('frontal-fab-total')).toHaveTextContent('– / 18');
      expect(screen.getByText('0/6 assessed')).toBeInTheDocument();
    });

    it('Reset FAB clears only the FAB scores', () => {
      render(<FrontalBedsideChecklist />);
      fireEvent.click(checkbox('Apathy'));
      fireEvent.click(within(fabItem('3. Motor programming')).getByRole('radio', { name: '0' }));
      expect(screen.getByTestId('frontal-fab-total')).toHaveTextContent('0 / 18');
      click('Reset FAB');
      expect(screen.getByTestId('frontal-fab-total')).toHaveTextContent('– / 18');
      expect(count()).toHaveTextContent('1');
    });

    it('Copy report with FAB omits the FAB block when nothing is scored', async () => {
      render(<FrontalBedsideChecklist />);
      click('Copy report with FAB');
      await waitFor(() => expect(writeText).toHaveBeenCalled());
      expect(writeText.mock.calls[0][0]).toBe(`${TITLE}\nTotal/score: 0 positive findings`);
    });

    it('Copy report with FAB appends scored items and the total', async () => {
      render(<FrontalBedsideChecklist />);
      fireEvent.click(checkbox('Apathy'));
      fireEvent.change(observations(), { target: { value: 'Note' } });
      const score = (item: string, n: number) =>
        fireEvent.click(within(fabItem(item)).getByRole('radio', { name: String(n) }));
      score('1. Conceptualization', 2);
      score('2. Mental flexibility', 3);
      score('3. Motor programming', 1);
      score('4. Sensitivity to interference', 0);
      score('5. Inhibitory control', 2);
      score('6. Environmental autonomy', 3);
      click('Copy report with FAB');
      await waitFor(() => expect(writeText).toHaveBeenCalled());
      expect(writeText.mock.calls[0][0]).toBe(
        [
          TITLE,
          'Behaviour and motivation: Apathy',
          'Total/score: 1 positive finding',
          'Additional observations: Note',
          'Frontal Assessment Battery (FAB)',
          'Similarities: 2',
          'Lexical fluency: 3',
          'Luria fist-edge-palm sequence: 1',
          'Conflicting instructions: 0',
          'Go/No-Go test: 2',
          'Prehension behaviour: 3',
          'Total/score: 11/18',
        ].join('\n'),
      );
      expect(await screen.findByRole('button', { name: 'Copied' })).toBeInTheDocument();
    });

    it('partial FAB lists only scored items and the running sum', async () => {
      render(<FrontalBedsideChecklist />);
      fireEvent.click(within(fabItem('5. Inhibitory control')).getByRole('radio', { name: '2' }));
      click('Copy report with FAB');
      await waitFor(() => expect(writeText).toHaveBeenCalled());
      expect(writeText.mock.calls[0][0]).toBe(
        [TITLE, 'Total/score: 0 positive findings', 'Frontal Assessment Battery (FAB)', 'Go/No-Go test: 2', 'Total/score: 2/18'].join('\n'),
      );
    });
  });
});

describe('LobarFunctionsAssessment frontal tab', () => {
  const renderLobar = () =>
    render(
      <LanguageProvider>
        <LobarFunctionsAssessment onBack={() => {}} />
      </LanguageProvider>,
    );

  it('shows the checklist and FAB only on the Frontal tab', async () => {
    const { container } = renderLobar();
    expect(container.querySelector('#frontal-bedside-checklist')).toBeNull();
    const tab = screen.getByRole('tab', { name: /Frontal/ });
    fireEvent.mouseDown(tab);
    fireEvent.click(tab);
    await waitFor(() => expect(container.querySelector('#frontal-bedside-checklist')).not.toBeNull());
    expect(container.querySelector('#frontal-fab')).not.toBeNull();
    // Existing frontal domains still render before the checklist.
    const checklist = container.querySelector('#frontal-bedside-checklist')!;
    const firstTest = container.querySelector('[role="tabpanel"] .grid');
    expect(firstTest).not.toBeNull();
    expect(firstTest!.compareDocumentPosition(checklist) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it.each(['#frontal-bedside-checklist', '#frontal-fab'])('opens the Frontal tab and scrolls for %s', (hash) => {
    window.location.hash = hash;
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;
    const { container } = renderLobar();
    expect(container.querySelector(hash)).not.toBeNull();
    expect(scroll).toHaveBeenCalledTimes(1);
    expect(scroll.mock.instances[0]).toBe(container.querySelector(hash));
  });
});
