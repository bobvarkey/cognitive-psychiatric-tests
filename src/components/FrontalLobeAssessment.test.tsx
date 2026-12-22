import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';

const sub = vi.hoisted(() => ({ value: {} as Record<string, unknown> }));
vi.mock('@/contexts/SubscriptionContext', async (orig) => ({
  ...(await orig<typeof import('@/contexts/SubscriptionContext')>()),
  useSubscription: () => sub.value,
}));
vi.mock('@/contexts/PatientInfoContext', async (orig) => ({
  ...(await orig<typeof import('@/contexts/PatientInfoContext')>()),
  usePatientInfo: () => ({ clearPatientInfo: vi.fn() }),
}));
vi.mock('@/components/PatientInfoForm', () => ({ PatientInfoForm: () => null }));

import FrontalLobeAssessment from './FrontalLobeAssessment';
import LobarFunctionsAssessment from './LobarFunctionsAssessment';
import { AssessmentSelector, assessments } from './AssessmentSelector';
import { LanguageProvider } from '@/contexts/LanguageContext';

const ANCHORS = ['frontal-lobe-syndromes', 'frontal-lobe-function-tests', 'frontal-bedside-checklist', 'frontal-fab'];
const LOCKED = 'This assessment is part of Cognito Pro.';

const Probe = () => {
  const l = useLocation();
  return <div data-testid="loc">{`${l.pathname}${l.hash}`}</div>;
};

const renderRoutes = (entry: string) =>
  render(
    <LanguageProvider>
      <MemoryRouter initialEntries={[entry]}>
        <Probe />
        <Routes>
          <Route path="/assessment/lobarFunctions" element={<LobarFunctionsAssessment onBack={() => {}} />} />
          <Route path="/assessment/frontalLobe" element={<FrontalLobeAssessment onBack={() => {}} />} />
        </Routes>
      </MemoryRouter>
    </LanguageProvider>,
  );

let scroll: ReturnType<typeof vi.fn>;
beforeEach(() => {
  scroll = vi.fn();
  Element.prototype.scrollIntoView = scroll as unknown as Element['scrollIntoView'];
  window.scrollTo = vi.fn();
  sub.value = {
    subscription: null,
    premiumSource: 'none',
    setShowPaywall: vi.fn(),
    tier: 'none',
    demoTrialActive: false,
  };
});
afterEach(() => cleanup());

describe('Frontal Lobe list entry', () => {
  it('is registered in the Cognitive category right after Lobar Functions with the shortest subtitle and no description', () => {
    const keys = assessments.map((a) => a.key);
    const entry = assessments[keys.indexOf('frontalLobe')];
    expect(entry.name).toBe('Frontal Lobe');
    expect(entry.category).toContain('cognitive');
    expect(keys.indexOf('frontalLobe')).toBe(keys.indexOf('lobarFunctions') + 1);
    expect(entry.subtitle).toBe('Executive');
    expect(entry.description).toBe('');
  });

  it('appears in the Cognitive list, is not Pro-locked and opens without the paywall', async () => {
    window.history.pushState({}, '', '/');
    render(
      <LanguageProvider>
        <MemoryRouter>
          <AssessmentSelector />
        </MemoryRouter>
      </LanguageProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: /^Cognitive/ }));
    const card = screen.getByRole('button', { name: /^Frontal Lobe/ });
    expect(card.textContent).not.toContain('Pro');
    expect(screen.queryByText(LOCKED)).toBeNull();

    fireEvent.click(card);
    expect(await screen.findByRole('heading', { name: 'Frontal Lobe', level: 1 })).toBeInTheDocument();
    expect(screen.queryByText(LOCKED)).toBeNull();
    expect((sub.value.setShowPaywall as ReturnType<typeof vi.fn>)).not.toHaveBeenCalled();
  });
});

describe('FrontalLobeAssessment page', () => {
  it('renders the heading, then the images, checklist and FAB in order with their anchors', () => {
    const { container } = renderRoutes('/assessment/frontalLobe');
    expect(screen.getByRole('heading', { name: 'Frontal Lobe', level: 1 })).toBeInTheDocument();
    const els = ANCHORS.map((id) => container.querySelector(`#${id}`));
    els.forEach((el) => expect(el).not.toBeNull());
    expect(within(els[0] as HTMLElement).getByAltText('Frontal Lobe Syndromes')).toBeInTheDocument();
    expect(within(els[1] as HTMLElement).getByAltText('Frontal Lobe Function Tests')).toBeInTheDocument();
    expect(within(els[2] as HTMLElement).getByRole('heading', { name: 'Practical Bedside Frontal Lobe Examination Checklist' })).toBeInTheDocument();
    expect(els[3]!.textContent).toContain('Frontal Assessment Battery');
    for (let i = 0; i < ANCHORS.length - 1; i++) {
      expect(els[i]!.compareDocumentPosition(els[i + 1]!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }
    const heading = screen.getByRole('heading', { name: 'Frontal Lobe', level: 1 });
    expect(heading.compareDocumentPosition(els[0]!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('opens the Frontal Lobe Function Tests chart in an enlarged dialog from /assessment/frontalLobe', async () => {
    renderRoutes('/assessment/frontalLobe');
    fireEvent.click(screen.getByRole('button', { name: 'Frontal Lobe Function Tests' }));
    const dialog = await screen.findByRole('dialog', { name: 'Frontal Lobe Function Tests' });
    const big = within(dialog).getByAltText('Frontal Lobe Function Tests');
    expect(big.className).toContain('object-contain');
    expect(big.className).toContain('max-w-[95vw]');
    expect(big.className).toContain('max-h-[85vh]');
    fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });

  it('calls onBack from the Back button', () => {
    const onBack = vi.fn();
    render(
      <LanguageProvider>
        <MemoryRouter initialEntries={['/assessment/frontalLobe']}>
          <FrontalLobeAssessment onBack={onBack} />
        </MemoryRouter>
      </LanguageProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: /Back/ }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('does not scroll without an anchor hash', () => {
    renderRoutes('/assessment/frontalLobe');
    expect(scroll).not.toHaveBeenCalled();
  });

  it.each(ANCHORS)('scrolls to #%s on load', (id) => {
    const { container } = renderRoutes(`/assessment/frontalLobe#${id}`);
    expect(scroll).toHaveBeenCalledTimes(1);
    expect(scroll.mock.instances[0]).toBe(container.querySelector(`#${id}`));
  });
});

describe('Lobar Functions Frontal tab', () => {
  it('no longer renders the image, checklist or FAB but keeps its frontal tests', async () => {
    const { container } = renderRoutes('/assessment/lobarFunctions');
    const tab = screen.getByRole('tab', { name: /Frontal/ });
    fireEvent.mouseDown(tab);
    fireEvent.click(tab);
    await waitFor(() => expect(screen.getByText('Frontal Lobe Testing')).toBeInTheDocument());
    ANCHORS.forEach((id) => expect(container.querySelector(`#${id}`)).toBeNull());
    expect(screen.queryByText('Practical Bedside Frontal Lobe Examination Checklist')).toBeNull();
    expect(screen.queryByAltText('Frontal Lobe Syndromes')).toBeNull();
    expect(screen.queryByAltText('Frontal Lobe Function Tests')).toBeNull();
    expect(screen.getByText('Localization hint')).toBeInTheDocument();
    expect(container.querySelector('[role="tabpanel"] .grid')).not.toBeNull();
  });

  it.each(ANCHORS)('redirects /assessment/lobarFunctions#%s to /assessment/frontalLobe#%s', async (id) => {
    const { container } = renderRoutes(`/assessment/lobarFunctions#${id}`);
    expect(screen.getByTestId('loc')).toHaveTextContent(`/assessment/frontalLobe#${id}`);
    expect(container.querySelector(`#${id}`)).not.toBeNull();
    expect(screen.queryByText('Frontal Lobe Testing')).toBeNull();
    expect(scroll).toHaveBeenCalledTimes(1);
    expect(scroll.mock.instances[0]).toBe(container.querySelector(`#${id}`));
  });

  it('replaces the history entry instead of pushing, so Back does not loop', () => {
    renderRoutes('/assessment/lobarFunctions#frontal-fab');
    expect(screen.getByTestId('loc')).toHaveTextContent('/assessment/frontalLobe#frontal-fab');
  });

  it('does not redirect for unrelated hashes or no hash', () => {
    renderRoutes('/assessment/lobarFunctions#something-else');
    expect(screen.getByTestId('loc')).toHaveTextContent('/assessment/lobarFunctions#something-else');
    expect(screen.getByRole('tab', { name: /Frontal/ })).toBeInTheDocument();
  });

  it('redirects through the full selector and lands on the Frontal Lobe page', async () => {
    render(
      <LanguageProvider>
        <MemoryRouter initialEntries={['/assessment/lobarFunctions#frontal-bedside-checklist']}>
          <AssessmentSelector />
        </MemoryRouter>
      </LanguageProvider>,
    );
    expect(await screen.findByRole('heading', { name: 'Frontal Lobe', level: 1 })).toBeInTheDocument();
    await waitFor(() => expect(document.querySelector('#frontal-bedside-checklist')).not.toBeNull());
    await waitFor(() => expect(scroll).toHaveBeenCalled());
  });
});
