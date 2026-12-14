import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';

vi.mock('@/components/PatientInfoForm', () => ({ PatientInfoForm: () => null }));

import { FrontalLobeSyndromesImage } from './FrontalLobeSyndromesImage';
import LobarFunctionsAssessment from './LobarFunctionsAssessment';
import { LanguageProvider } from '@/contexts/LanguageContext';

afterEach(() => {
  cleanup();
  window.location.hash = '';
});

describe('FrontalLobeSyndromesImage', () => {
  it('renders the inline image inside #frontal-lobe-syndromes', () => {
    const { container } = render(<FrontalLobeSyndromesImage />);
    const section = container.querySelector('section#frontal-lobe-syndromes');
    expect(section).not.toBeNull();
    const img = within(section as HTMLElement).getByAltText('Frontal Lobe Syndromes');
    expect(img).toHaveAttribute('width', '376');
    expect(img).toHaveAttribute('height', '250');
    expect(img.className).toContain('max-w-[376px]');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('opens an enlarged view in an accessible dialog', async () => {
    render(<FrontalLobeSyndromesImage />);
    const trigger = screen.getByRole('button', { name: 'Frontal Lobe Syndromes' });
    expect(trigger).toHaveAttribute('type', 'button');
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    fireEvent.click(trigger);
    const dialog = await screen.findByRole('dialog', { name: 'Frontal Lobe Syndromes' });
    const big = within(dialog).getByAltText('Frontal Lobe Syndromes');
    expect(big.className).toContain('object-contain');
    expect(big.className).toContain('max-w-[95vw]');
    expect(big.className).toContain('max-h-[85vh]');
    expect(big.className).toContain('bg-white');
    fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });
});

describe('LobarFunctionsAssessment frontal tab with syndromes image', () => {
  const renderLobar = () =>
    render(
      <LanguageProvider>
        <LobarFunctionsAssessment onBack={() => {}} />
      </LanguageProvider>,
    );

  it('shows the image only on the Frontal tab, before the checklist and the header card', async () => {
    const { container } = renderLobar();
    expect(container.querySelector('#frontal-lobe-syndromes')).toBeNull();
    const tab = screen.getByRole('tab', { name: /Frontal/ });
    fireEvent.mouseDown(tab);
    fireEvent.click(tab);
    await waitFor(() => expect(container.querySelector('#frontal-lobe-syndromes')).not.toBeNull());
    const image = container.querySelector('#frontal-lobe-syndromes')!;
    const checklist = container.querySelector('#frontal-bedside-checklist')!;
    expect(image.compareDocumentPosition(checklist) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(image.parentElement?.getAttribute('role')).toBe('tabpanel');
    expect(image.parentElement?.firstElementChild).toBe(image);
  });

  it('opens the Frontal tab and scrolls for #frontal-lobe-syndromes', () => {
    window.location.hash = '#frontal-lobe-syndromes';
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;
    const { container } = renderLobar();
    expect(container.querySelector('#frontal-lobe-syndromes')).not.toBeNull();
    expect(scroll).toHaveBeenCalledTimes(1);
  });
});
