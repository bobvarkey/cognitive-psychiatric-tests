import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { FRONTAL_LOBE_SYNDROMES_ID } from '@/data/frontalAnchors';
import frontalLobeSyndromesImg from '@/assets/frontal-lobe-syndromes.png';

const TITLE = 'Frontal Lobe Syndromes';

export function FrontalLobeSyndromesImage() {
  return (
    <section id={FRONTAL_LOBE_SYNDROMES_ID} className="scroll-mt-20">
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={TITLE}
            aria-haspopup="dialog"
            className="block w-full cursor-zoom-in rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <img
              src={frontalLobeSyndromesImg}
              alt={TITLE}
              width={376}
              height={250}
              className="block w-full max-w-[376px] h-auto mx-auto rounded-lg border bg-white"
            />
          </button>
        </DialogTrigger>
        <DialogContent
          aria-describedby={undefined}
          className="w-auto max-w-[95vw] max-h-[95vh] border-0 bg-transparent p-0 shadow-none sm:rounded-none"
        >
          <DialogTitle className="sr-only">{TITLE}</DialogTitle>
          <img
            src={frontalLobeSyndromesImg}
            alt={TITLE}
            className="block mx-auto max-w-[95vw] max-h-[85vh] object-contain rounded-lg border bg-white"
          />
        </DialogContent>
      </Dialog>
    </section>
  );
}

export default FrontalLobeSyndromesImage;
