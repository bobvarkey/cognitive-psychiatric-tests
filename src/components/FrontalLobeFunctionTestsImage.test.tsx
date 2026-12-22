import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';

import { FrontalLobeFunctionTestsImage } from './FrontalLobeFunctionTestsImage';

afterEach(() => {
  cleanup();
  window.location.hash = '';
});

describe('FrontalLobeFunctionTestsImage', () => {
  it('renders the inline image inside #frontal-lobe-function-tests', () => {
    const { container } = render(<FrontalLobeFunctionTestsImage />);
    const section = container.querySelector('section#frontal-lobe-function-tests');
    expect(section).not.toBeNull();
    const img = within(section as HTMLElement).getByAltText('Frontal Lobe Function Tests');
    expect(img).toHaveAttribute('width', '1024');
    expect(img).toHaveAttribute('height', '1536');
    expect(img.className).toContain('max-w-[1024px]');
    expect(img.className).toContain('h-auto');
    expect(img.className).toContain('bg-white');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('opens an enlarged view in an accessible dialog', async () => {
    render(<FrontalLobeFunctionTestsImage />);
    const trigger = screen.getByRole('button', { name: 'Frontal Lobe Function Tests' });
    expect(trigger).toHaveAttribute('type', 'button');
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    fireEvent.click(trigger);
    const dialog = await screen.findByRole('dialog', { name: 'Frontal Lobe Function Tests' });
    const big = within(dialog).getByAltText('Frontal Lobe Function Tests');
    expect(big.className).toContain('object-contain');
    expect(big.className).toContain('max-w-[95vw]');
    expect(big.className).toContain('max-h-[85vh]');
    expect(big.className).toContain('bg-white');
    fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });
});
