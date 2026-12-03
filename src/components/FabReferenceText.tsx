import { useState } from 'react';
import { Check, ChevronDown, ChevronRight, Copy, Download, ExternalLink, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FAB_REFERENCE_PDF_URL, FAB_REFERENCE_TEXT } from '@/data/fabReferenceText';
import { copyResultsToClipboard, downloadResultsText } from '@/lib/copyResults';

export function FabReferenceText() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyText = async () => {
    try {
      await copyResultsToClipboard(FAB_REFERENCE_TEXT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="mt-6 overflow-hidden rounded-lg border border-border bg-card" aria-labelledby="fab-reference-heading">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/40"
        aria-expanded={open}
        aria-controls="fab-reference-text"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="flex items-center gap-2">
          <FileText className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            <span id="fab-reference-heading" className="block text-sm font-semibold">FAB administration and scoring text</span>
            <span className="mt-0.5 block text-xs text-muted-foreground">Full instructions, scoring rules and interpretation from the supplied PDF</span>
          </span>
        </span>
        {open ? <ChevronDown className="h-4 w-4 shrink-0" /> : <ChevronRight className="h-4 w-4 shrink-0" />}
      </button>

      {open && (
        <div id="fab-reference-text" className="border-t border-border p-4">
          <div className="mb-4 flex flex-wrap gap-2">
            <Button type="button" variant="outline" size="sm" onClick={copyText}>
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied' : 'Copy full text'}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => downloadResultsText(FAB_REFERENCE_TEXT, 'frontal-assessment-battery-fab-reference.txt')}
            >
              <Download className="h-4 w-4" /> Download .txt
            </Button>
            <a
              href={FAB_REFERENCE_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs text-primary hover:underline"
            >
              Open original FAB PDF <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <pre className="max-h-[70vh] overflow-auto whitespace-pre-wrap break-words rounded-md bg-muted/30 p-4 font-sans text-sm leading-relaxed text-foreground">
            {FAB_REFERENCE_TEXT}
          </pre>
        </div>
      )}
    </section>
  );
}
