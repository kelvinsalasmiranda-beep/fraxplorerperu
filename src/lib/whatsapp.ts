import { CONTACT } from '@/data/site';

export function buildWhatsAppUrl(text: string, phone = CONTACT.whatsapp1): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function openWhatsApp(text: string, phone = CONTACT.whatsapp1) {
  window.open(buildWhatsAppUrl(text, phone), '_blank', 'noopener,noreferrer');
}

export function bookingWhatsAppText(
  intro: string,
  ask: string,
  fields: { label: string; value: string }[]
): string {
  const lines = [intro, ...fields.map((field) => `${field.label}: ${field.value}`), ask];
  return lines.filter(Boolean).join('\n');
}

type SpreadsheetRow = { label: string; value: string };
type SpreadsheetHeaders = { field: string; value: string };

function wrapCell(text: string, width: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return ['—'];
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= width) {
      current = next;
      continue;
    }
    if (current) lines.push(current);
    if (word.length <= width) {
      current = word;
    } else {
      for (let i = 0; i < word.length; i += width) lines.push(word.slice(i, i + width));
      current = '';
    }
  }
  if (current) lines.push(current);
  return lines;
}

/** Mensaje tipo cuadro (Excel) en bloque monoespaciado de WhatsApp */
export function whatsappSpreadsheet(
  title: string,
  rows: SpreadsheetRow[],
  footer?: string,
  headers: SpreadsheetHeaders = { field: 'Campo', value: 'Dato' }
): string {
  const valueWrap = 32;
  const prepared = rows.map((row) => ({
    label: row.label.trim() || '—',
    lines: wrapCell(row.value, valueWrap),
  }));
  const labelWidth = Math.max(headers.field.length, ...prepared.map((row) => row.label.length));
  const valueWidth = Math.max(headers.value.length, ...prepared.flatMap((row) => row.lines.map((line) => line.length)));
  const top = `┌${'─'.repeat(labelWidth + 2)}┬${'─'.repeat(valueWidth + 2)}┐`;
  const mid = `├${'─'.repeat(labelWidth + 2)}┼${'─'.repeat(valueWidth + 2)}┤`;
  const bot = `└${'─'.repeat(labelWidth + 2)}┴${'─'.repeat(valueWidth + 2)}┘`;
  const cell = (left: string, right: string) => `│ ${left.padEnd(labelWidth)} │ ${right.padEnd(valueWidth)} │`;

  const body: string[] = [];
  prepared.forEach((row, index) => {
    if (index > 0) body.push(mid);
    row.lines.forEach((line, lineIndex) => {
      body.push(cell(lineIndex === 0 ? row.label : '', line));
    });
  });

  const table = [top, cell(headers.field, headers.value), mid, ...body, bot].join('\n');
  return [`*${title}*`, '```', table, '```', footer].filter(Boolean).join('\n');
}
