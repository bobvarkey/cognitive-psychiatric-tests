import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { FrontalBedsideChecklist } from '@/components/FrontalBedsideChecklist';
import { FrontalLobeSyndromesImage } from '@/components/FrontalLobeSyndromesImage';
import { FrontalLobeFunctionTestsImage } from '@/components/FrontalLobeFunctionTestsImage';
import { frontalAnchorFromHash } from '@/data/frontalAnchors';

interface FrontalLobeAssessmentProps {
  onBack: () => void;
}

export default function FrontalLobeAssessment({ onBack }: FrontalLobeAssessmentProps) {
  const { isMl } = useLanguage();
  const { hash } = useLocation();

  // Scroll to a deep-linked anchor on load and whenever the hash changes.
  useEffect(() => {
    const id = frontalAnchorFromHash(hash);
    if (id) document.getElementById(id)?.scrollIntoView?.();
  }, [hash]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-foreground p-4 md:p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <Button variant="outline" onClick={onBack} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            {isMl ? 'തിരികെ' : 'Back'}
          </Button>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold">Frontal Lobe</h1>
        <FrontalLobeSyndromesImage />
        <FrontalLobeFunctionTestsImage />
        <FrontalBedsideChecklist />
      </div>
    </div>
  );
}
