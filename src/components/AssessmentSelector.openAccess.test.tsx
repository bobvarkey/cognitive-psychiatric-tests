import { render, screen, fireEvent } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const sub = vi.hoisted(() => ({ value: {} as Record<string, unknown> }));
vi.mock('@/contexts/SubscriptionContext', async (orig) => ({
  ...(await orig<typeof import('@/contexts/SubscriptionContext')>()),
  useSubscription: () => sub.value,
}));

vi.mock('@/contexts/LanguageContext', async (orig) => ({
  ...(await orig<typeof import('@/contexts/LanguageContext')>()),
  useLanguage: () => ({ t: (k: string) => k, language: 'en', setLanguage: vi.fn() }),
}));

vi.mock('@/contexts/PatientInfoContext', async (orig) => ({
  ...(await orig<typeof import('@/contexts/PatientInfoContext')>()),
  usePatientInfo: () => ({ clearPatientInfo: vi.fn() }),
}));

vi.mock('react-router-dom', async (orig) => ({
  ...(await orig<typeof import('react-router-dom')>()),
  useNavigate: () => vi.fn(),
  useLocation: () => ({ pathname: window.location.pathname }),
}));

// Stubbed so opening an assessment can be observed without the context tree a
// real one pulls in.
vi.mock('@/components/PsychiatricTriageAssessment', () => ({
  PsychiatricTriageAssessment: () => <div data-testid="triage">triage</div>,
}));
vi.mock('@/components/CcsaAssessment', () => ({
  CcsaAssessment: () => <div data-testid="ccsa">ccsa</div>,
}));

import { AssessmentSelector } from './AssessmentSelector';

const LOCKED = 'This assessment is part of Cognito Pro.';

describe('open access without sign-in or entitlement', () => {
  let setShowPaywall: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    window.scrollTo = vi.fn();
    window.history.pushState({}, '', '/');
    setShowPaywall = vi.fn();
    // A visitor with nothing: no subscription, no entitlement, no trial.
    sub.value = {
      subscription: null,
      premiumSource: 'none',
      setShowPaywall,
      tier: 'none',
      demoTrialActive: false,
    };
  });

  it('renders the assessments list on "/" with no lock badges', () => {
    render(<AssessmentSelector />);

    expect(screen.getByRole('button', { name: /^Cognitive/ })).toBeTruthy();
    expect(screen.queryByText(LOCKED)).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /^Cognitive/ }));
    // Previously badged "Pro" for a visitor with no access.
    expect(screen.getByRole('button', { name: /^Lobar Functions/ }).textContent).not.toContain('Pro');
    expect(screen.getByRole('button', { name: /^CCSA/ }).textContent).not.toContain('Pro');
  });

  it('opens an assessment on click without showing the paywall', async () => {
    render(<AssessmentSelector />);
    fireEvent.click(screen.getByRole('button', { name: /^Cognitive/ }));
    fireEvent.click(screen.getByRole('button', { name: /^CCSA/ }));

    expect(await screen.findByTestId('ccsa')).toBeTruthy();
    expect(screen.queryByText(LOCKED)).toBeNull();
    expect(setShowPaywall).not.toHaveBeenCalled();
  });

  it('opens a deep-linked assessment instead of the Pro lock screen', async () => {
    window.history.pushState({}, '', '/assessment/triage');
    render(<AssessmentSelector />);

    expect(await screen.findByTestId('triage')).toBeTruthy();
    expect(screen.queryByText(LOCKED)).toBeNull();
    expect(setShowPaywall).not.toHaveBeenCalled();
  });
});
