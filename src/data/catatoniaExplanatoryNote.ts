import rawNote from './catatoniaExplanatoryNote.txt?raw';

export type ExplanatoryNoteBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'table'; header: string[]; rows: string[][] }
  | { type: 'list'; items: string[] }
  | { type: 'takeaway'; label: string; text: string };

export const TAKEAWAY_LABEL = 'The simplest way to remember it:';

/** Parses the verbatim note into typed blocks without altering any wording. */
export const parseExplanatoryNote = (raw: string): ExplanatoryNoteBlock[] =>
  raw
    .replace(/\r\n?/g, '\n')
    .split(/\n{2,}/)
    .map(chunk => chunk.split('\n').filter(line => line.trim() !== ''))
    .filter(lines => lines.length > 0)
    .map((lines): ExplanatoryNoteBlock => {
      if (lines.every(line => line.includes('\t'))) {
        const [header, ...rows] = lines.map(line => line.split('\t'));
        return { type: 'table', header, rows };
      }
      if (lines.every(line => line.startsWith('* '))) {
        return { type: 'list', items: lines.map(line => line.slice(2)) };
      }
      const text = lines.join('\n');
      if (text.startsWith(TAKEAWAY_LABEL)) {
        return { type: 'takeaway', label: TAKEAWAY_LABEL, text: text.slice(TAKEAWAY_LABEL.length) };
      }
      if (lines.length === 1 && !/[.:]$/.test(text)) {
        return { type: 'heading', text };
      }
      return { type: 'paragraph', text };
    });

export const CATATONIA_EXPLANATORY_NOTE: ExplanatoryNoteBlock[] = parseExplanatoryNote(rawNote);
