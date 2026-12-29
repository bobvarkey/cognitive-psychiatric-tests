import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { TooltipProvider } from '@/components/ui/tooltip';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { LumbarPunctureTriageAssessment } from './LumbarPunctureTriageAssessment';
import { LumbarPunctureTriageImage } from './LumbarPunctureTriageImage';
import { AssessmentSelector, assessments } from './AssessmentSelector';
import { LUMBAR_PUNCTURE_TRIAGE } from '@/data/lumbarPunctureTriage';

vi.mock('@/contexts/SubscriptionContext', async (orig) => ({
  ...(await orig<typeof import('@/contexts/SubscriptionContext')>()),
  useSubscription: () => ({
    subscription: null,
    premiumSource: 'none',
    setShowPaywall: vi.fn(),
    tier: 'none',
    demoTrialActive: false,
  }),
}));
vi.mock('@/contexts/PatientInfoContext', async (orig) => ({
  ...(await orig<typeof import('@/contexts/PatientInfoContext')>()),
  usePatientInfo: () => ({ clearPatientInfo: vi.fn() }),
}));
vi.mock('@/components/PatientInfoForm', () => ({ PatientInfoForm: () => null }));

const renderTool = (entry = '/assessment/lumbar-puncture-triage') =>
  render(
    <LanguageProvider>
      <TooltipProvider>
        <MemoryRouter initialEntries={[entry]}>
          <LumbarPunctureTriageAssessment onBack={() => {}} />
        </MemoryRouter>
      </TooltipProvider>
    </LanguageProvider>,
  );

beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn() as unknown as Element['scrollIntoView'];
  window.scrollTo = vi.fn();
});
afterEach(() => cleanup());

describe('Lumbar Puncture Triage list entry', () => {
  it('is registered under Psychosis with a searchable name and subtitle', () => {
    const entry = assessments.find((a) => a.key === 'lumbar-puncture-triage');
    expect(entry?.name).toBe('Lumbar Puncture Triage');
    expect(entry?.subtitle).toBe('New-Onset Psychosis');
    expect(entry?.category).toContain('psychosis');
  });
});

describe('LumbarPunctureTriageImage', () => {
  it('renders the flowchart and opens an enlarged dialog', async () => {
    render(
      <TooltipProvider>
        <LumbarPunctureTriageImage />
      </TooltipProvider>,
    );
    const img = screen.getByAltText('Lumbar puncture triage in psychiatric syndromes');
    expect(img).toHaveAttribute('width', '1618');
    expect(img).toHaveAttribute('height', '2048');
    fireEvent.click(screen.getByRole('button', { name: 'Lumbar puncture triage in psychiatric syndromes' }));
    const dialog = await screen.findByRole('dialog', { name: 'Lumbar puncture triage in psychiatric syndromes' });
    expect(within(dialog).getByAltText('Lumbar puncture triage in psychiatric syndromes').className).toContain(
      'object-contain',
    );
    fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });

  it('includes a screen-reader transcription of the flowchart', () => {
    render(<LumbarPunctureTriageImage />);
    expect(screen.getByText(/Tier A\. At least one red flag/)).toHaveClass('sr-only');
    expect(screen.getByText(/Visual hallucinations/)).toBeInTheDocument();
    expect(screen.getByText(/Borrelia burgdorferi/)).toBeInTheDocument();
  });
});

describe('LumbarPunctureTriageAssessment', () => {
  it('renders the heading, flowchart anchor and tier questions from the JSON', () => {
    const { container } = renderTool('/assessment/lumbar-puncture-triage#lumbar-puncture-triage');
    expect(screen.getByRole('heading', { name: 'Lumbar Puncture Triage in Psychiatric Syndromes' })).toBeInTheDocument();
    expect(container.querySelector('#lumbar-puncture-triage')).not.toBeNull();
    expect(screen.getByText(LUMBAR_PUNCTURE_TRIAGE.tiers.tier_a.question)).toBeInTheDocument();
    expect(screen.getByText(LUMBAR_PUNCTURE_TRIAGE.tiers.tier_b.question)).toBeInTheDocument();
    expect(screen.getByText(LUMBAR_PUNCTURE_TRIAGE.tiers.tier_c.question)).toBeInTheDocument();
    expect(screen.getByText(LUMBAR_PUNCTURE_TRIAGE.tiers.tier_d.question)).toBeInTheDocument();
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
  });

  it('shows Tier A disposition after a red flag is checked', () => {
    renderTool();
    fireEvent.click(screen.getByLabelText('Catatonia or new motor symptoms'));
    expect(screen.getByText('Tier A — Timing-sensitive lumbar puncture')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Yes' })).toBeNull();
  });

  it('shows Tier B, then Tier C, then Tier D Yes and No dispositions in order', () => {
    renderTool();
    fireEvent.click(screen.getByLabelText('Abnormal or borderline MRI, EEG, or brain FDG-PET'));
    expect(screen.getByText('Tier B — Conditional lumbar puncture')).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText('Abnormal or borderline MRI, EEG, or brain FDG-PET'));
    fireEvent.click(screen.getByLabelText('Progressive cognitive syndrome'));
    expect(screen.getByText('Tier C — Selective lumbar puncture')).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText('Progressive cognitive syndrome'));
    fireEvent.click(screen.getByRole('button', { name: 'Yes' }));
    expect(screen.getByText('Tier D — Lumbar puncture not routinely indicated')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'No' }));
    expect(screen.getByText('Atypical or uncertain course')).toBeInTheDocument();
    expect(screen.getByText('Seek specialist multidisciplinary team review')).toBeInTheDocument();
  });

  it('keeps Tier A disposition when later tiers are also checked', () => {
    renderTool();
    fireEvent.click(screen.getByLabelText('Visual hallucinations'));
    fireEvent.click(screen.getByLabelText('Abnormal or borderline MRI, EEG, or brain FDG-PET'));
    fireEvent.click(screen.getByLabelText('Progressive cognitive syndrome'));
    expect(screen.getByText('Tier A — Timing-sensitive lumbar puncture')).toBeInTheDocument();
    expect(screen.queryByText('Tier B — Conditional lumbar puncture')).toBeNull();
  });

  it('opens from the home Psychosis list', async () => {
    window.history.pushState({}, '', '/');
    render(
      <LanguageProvider>
        <TooltipProvider>
          <MemoryRouter>
            <AssessmentSelector />
          </MemoryRouter>
        </TooltipProvider>
      </LanguageProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: /^Psychosis/ }));
    fireEvent.click(screen.getByRole('button', { name: /^Lumbar Puncture Triage/ }));
    expect(
      await screen.findByRole('heading', { name: 'Lumbar Puncture Triage in Psychiatric Syndromes' }),
    ).toBeInTheDocument();
  });
});
