import { useEffect } from 'react';
import { BookOpen } from 'lucide-react';
import { CATATONIA_EXPLANATORY_NOTE } from '@/data/catatoniaExplanatoryNote';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export const CATATONIA_EXPLANATORY_NOTE_ID = 'catatonia-explanatory-note';

export const CatatoniaExplanatoryNote = () => {
  useEffect(() => {
    if (window.location.hash === `#${CATATONIA_EXPLANATORY_NOTE_ID}`) {
      document.getElementById(CATATONIA_EXPLANATORY_NOTE_ID)?.scrollIntoView?.();
    }
  }, []);

  return (
    <section
      id={CATATONIA_EXPLANATORY_NOTE_ID}
      aria-labelledby={`${CATATONIA_EXPLANATORY_NOTE_ID}-title`}
      className="scroll-mt-20 mt-8 rounded-lg border bg-card text-card-foreground"
    >
      <h3
        id={`${CATATONIA_EXPLANATORY_NOTE_ID}-title`}
        className="flex items-center gap-2 rounded-t-lg border-b bg-indigo-50 px-4 py-3 text-lg font-semibold text-indigo-900"
      >
        <BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" />
        Explanatory note
      </h3>
      <div className="space-y-4 p-4 text-sm leading-relaxed sm:text-base">
        {CATATONIA_EXPLANATORY_NOTE.map((block, index) => {
          switch (block.type) {
            case 'heading':
              return (
                <h4 key={index} className="pt-2 text-base font-semibold text-indigo-800 sm:text-lg">
                  {block.text}
                </h4>
              );
            case 'table':
              return (
                <div key={index} className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-indigo-50/60">
                        {block.header.map((cell, i) => (
                          <TableHead key={i} scope="col" className="h-auto px-3 py-2 font-semibold text-indigo-900">
                            {cell}
                          </TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {block.rows.map((row, r) => (
                        <TableRow key={r}>
                          {row.map((cell, c) => (
                            <TableCell key={c} className={`px-3 py-2 align-top whitespace-normal break-words ${c === 0 ? 'font-medium' : ''}`}>
                              {cell}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              );
            case 'list':
              return (
                <ul key={index} className="list-disc space-y-1 pl-6">
                  {block.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              );
            case 'takeaway':
              return (
                <div key={index} className="rounded-md border-l-4 border-indigo-500 bg-indigo-50 p-4 text-indigo-950">
                  <p>
                    <strong>{block.label}</strong>
                    {block.text}
                  </p>
                </div>
              );
            default:
              return <p key={index}>{block.text}</p>;
          }
        })}
      </div>
    </section>
  );
};
