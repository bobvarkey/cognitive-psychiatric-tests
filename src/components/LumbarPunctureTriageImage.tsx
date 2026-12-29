import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { FLOWCHART_TRANSCRIPTION } from '@/lib/lumbarPunctureTriage';
import lumbarPunctureTriageImg from '@/assets/lumbar-puncture-triage.jpg';

const TITLE = 'Lumbar puncture triage in psychiatric syndromes';

export function LumbarPunctureTriageImage() {
  return (
    <section>
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={TITLE}
            aria-haspopup="dialog"
            className="block w-full cursor-zoom-in rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <img
              src={lumbarPunctureTriageImg}
              alt={TITLE}
              width={1618}
              height={2048}
              className="block w-full max-w-[1024px] h-auto mx-auto rounded-lg border bg-white"
            />
          </button>
        </DialogTrigger>
        <DialogContent
          aria-describedby={undefined}
          className="w-auto max-w-[95vw] max-h-[95vh] border-0 bg-transparent p-0 shadow-none sm:rounded-none"
        >
          <DialogTitle className="sr-only">{TITLE}</DialogTitle>
          <img
            src={lumbarPunctureTriageImg}
            alt={TITLE}
            className="block mx-auto max-w-[95vw] max-h-[85vh] object-contain rounded-lg border bg-white"
          />
        </DialogContent>
      </Dialog>
      <p className="sr-only">{FLOWCHART_TRANSCRIPTION}</p>
    </section>
  );
}

export default LumbarPunctureTriageImage;
