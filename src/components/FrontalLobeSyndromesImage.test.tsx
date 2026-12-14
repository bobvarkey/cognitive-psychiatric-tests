import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';

import { FrontalLobeSyndromesImage } from './FrontalLobeSyndromesImage';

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
