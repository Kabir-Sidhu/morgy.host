import { type ReactNode } from 'react';
import { NAV_LEGAL_DOCS, type LegalDoc } from '../data/legalDocs';
import { SUPPORT_EMAIL } from '../data/siteData';

interface LegalPageProps {
  doc: LegalDoc;
  onNavigate: (path: string) => void;
}

function renderInline(text: string, onNavigate: (path: string) => void, keyPrefix: string): ReactNode[] {
  const pattern = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`|\*([^*]+)\*)/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let tokenIdx = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const key = `${keyPrefix}-${tokenIdx++}`;
    if (match[2] !== undefined && match[3] !== undefined) {
      const label = match[2];
      const href = match[3];
      if (href.startsWith('/')) {
        parts.push(
          <a
            key={key}
            href={href}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(href);
            }}
            className="font-medium text-accent underline decoration-accent/30 underline-offset-3 transition-colors hover:decoration-accent"
          >
            {label}
          </a>,
        );
      } else {
        parts.push(
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-accent underline decoration-accent/30 underline-offset-3 transition-colors hover:decoration-accent"
          >
            {label}
          </a>,
        );
      }
    } else if (match[4] !== undefined) {
      parts.push(
        <strong key={key} className="font-semibold text-ink">
          {renderInline(match[4], onNavigate, `${key}-b`)}
        </strong>,
      );
    } else if (match[5] !== undefined) {
      parts.push(
        <code
          key={key}
          className="rounded-md bg-mist px-1.5 py-0.5 font-mono text-[0.85em] break-words text-ink"
        >
          {match[5]}
        </code>,
      );
    } else if (match[6] !== undefined) {
      parts.push(
        <em key={key} className="italic">
          {renderInline(match[6], onNavigate, `${key}-i`)}
        </em>,
      );
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function isTableSeparator(line: string): boolean {
  return /^\|?[\s:-]+\|[\s|:-]+\|?$/.test(line.trim());
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function renderMarkdown(content: string, onNavigate: (path: string) => void): ReactNode[] {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const nodes: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();

    if (!line) {
      i++;
      continue;
    }

    if (/^---+$/.test(line)) {
      nodes.push(<hr key={`hr-${i}`} className="my-10 border-line" />);
      i++;
      continue;
    }

    // Headings
    const headingMatch = /^(#{1,3})\s+(.+)$/.exec(line);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2];
      if (level === 1) {
        nodes.push(
          <h1
            key={`h1-${i}`}
            className="title mb-6"
          >
            {renderInline(text, onNavigate, `h1-${i}`)}
          </h1>,
        );
      } else if (level === 2) {
        nodes.push(
          <h2
            key={`h2-${i}`}
            className="mt-10 text-[1.625rem] leading-tight font-semibold tracking-[-0.025em]"
          >
            {renderInline(text, onNavigate, `h2-${i}`)}
          </h2>,
        );
      } else {
        nodes.push(
          <h3 key={`h3-${i}`} className="mt-7 text-lg font-semibold">
            {renderInline(text, onNavigate, `h3-${i}`)}
          </h3>,
        );
      }
      i++;
      continue;
    }

    // Tables
    if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes('|') && lines[i].trim().length > 0) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      nodes.push(
        <div
          key={`tbl-${i}`}
          className="my-6 overflow-x-auto rounded-2xl bg-mist"
        >
          <table className="w-full min-w-[540px] border-collapse text-left text-[15px]">
            <thead className="border-b border-line font-semibold">
              <tr>
                {headers.map((h, idx) => (
                  <th key={idx} className="px-4 py-3">
                    {renderInline(h, onNavigate, `th-${i}-${idx}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((row, rIdx) => (
                <tr key={rIdx} className="align-top">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-3 leading-relaxed">
                      {renderInline(cell, onNavigate, `td-${i}-${rIdx}-${cIdx}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Blockquotes
    if (line.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      nodes.push(
        <blockquote
          key={`bq-${i}`}
          className="my-6 space-y-2 rounded-2xl bg-mist px-6 py-5"
        >
          {quoteLines.map((ql, qIdx) =>
            ql ? (
              <p key={qIdx}>{renderInline(ql, onNavigate, `bq-${i}-${qIdx}`)}</p>
            ) : null,
          )}
        </blockquote>,
      );
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i++;
      }
      nodes.push(
        <ul key={`ul-${i}`} className="my-4 list-disc space-y-2 pl-6">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, onNavigate, `ul-${i}-${idx}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      nodes.push(
        <ol key={`ol-${i}`} className="my-4 list-decimal space-y-2 pl-6">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, onNavigate, `ol-${i}-${idx}`)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    // Paragraph (join consecutive plain lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,3}\s|[-*]\s|\d+\.\s|>|---+$)/.test(lines[i].trim()) &&
      !(lines[i].includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    const paraText = paraLines.join(' ');
    nodes.push(
      <p key={`p-${i}`} className="my-4">
        {renderInline(paraText, onNavigate, `p-${i}`)}
      </p>,
    );
  }

  return nodes;
}

export function LegalPage({ doc, onNavigate }: LegalPageProps) {
  return (
    <section className="pt-28 pb-24 sm:pt-36">
      <div className="shell grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-20">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <nav
            aria-label="Legal documents"
            className="-mx-5 flex gap-1 overflow-x-auto px-5 [scrollbar-width:none] lg:-mx-4 lg:flex-col lg:overflow-visible lg:px-0"
          >
            {NAV_LEGAL_DOCS.map((item) => {
              const active = item.slug === doc.slug;
              return (
                <a
                  key={item.slug}
                  href={item.path}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className={`shrink-0 rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors ${
                    active ? 'bg-ink text-white' : 'text-mute hover:text-ink'
                  }`}
                >
                  {item.shortTitle}
                </a>
              );
            })}
          </nav>
          <div className="mt-8 hidden text-[15px] text-mute lg:block">
            <p>Legal, privacy, abuse, DMCA, GDPR/DPDP and EU DSA contact:</p>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="mt-1 inline-block font-semibold text-accent hover:underline"
            >
              {SUPPORT_EMAIL}
            </a>
          </div>
        </aside>

        <article className="max-w-[720px] min-w-0">{renderMarkdown(doc.content, onNavigate)}</article>
      </div>
    </section>
  );
}
