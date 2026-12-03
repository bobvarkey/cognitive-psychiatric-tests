import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FAB_REFERENCE_PDF_URL, FAB_REFERENCE_TEXT } from '@/data/fabReferenceText';
import { copyResultsToClipboard, downloadResultsText } from '@/lib/copyResults';
import { FabReferenceText } from './FabReferenceText';

vi.mock('@/lib/copyResults', () => ({
  copyResultsToClipboard: vi.fn().mockResolvedValue(FAB_REFERENCE_TEXT),
  downloadResultsText: vi.fn().mockReturnValue(FAB_REFERENCE_TEXT),
}));

describe('FabReferenceText', () => {
  it('opens the complete FAB administration text and links the source PDF', () => {
    render(<FabReferenceText />);
    fireEvent.click(screen.getByRole('button', { name: /FAB administration and scoring text/i }));

    expect(screen.getByText(/word repetitions or variations/i)).toBeInTheDocument();
    expect(screen.getByText(/Patient performs six correct consecutive series alone: 3/i)).toBeInTheDocument();
    expect(screen.getByText(/Without saying anything or looking at the patient/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Open original FAB PDF/i })).toHaveAttribute('href', FAB_REFERENCE_PDF_URL);
  });

  it('copies and downloads the full reference text', async () => {
    render(<FabReferenceText />);
    fireEvent.click(screen.getByRole('button', { name: /FAB administration and scoring text/i }));
    fireEvent.click(screen.getByRole('button', { name: 'Copy full text' }));
    expect(copyResultsToClipboard).toHaveBeenCalledWith(FAB_REFERENCE_TEXT);
    expect(await screen.findByRole('button', { name: 'Copied' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Download .txt' }));
    expect(downloadResultsText).toHaveBeenCalledWith(
      FAB_REFERENCE_TEXT,
      'frontal-assessment-battery-fab-reference.txt',
    );
  });
});
