import { type ReactNode } from 'react';
import { ArrowLeft, Mail, ShieldAlert } from 'lucide-react';
import { LEGAL_DOCS, type LegalDoc } from '../data/legalDocs';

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
            className="font-medium text-indigo-400 underline decoration-indigo-400/40 underline-offset-2 transition-colors hover:text-indigo-300"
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
            className="font-medium text-indigo-400 underline decoration-indigo-400/40 underline-offset-2 transition-colors hover:text-indigo-300"
          >
            {label}
          </a>,
        );
      }
    } else if (match[4] !== undefined) {
      parts.push(
        <strong key={key} className="font-semibold text-zinc-100">
          {renderInline(match[4], onNavigate, `${key}-b`)}
        </strong>,
      );
    } else if (match[5] !== undefined) {
      parts.push(
        <code
          key={key}
          className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[0.85em] text-indigo-200"
        >
          {match[5]}
        </code>,
      );
    } else if (match[6] !== undefined) {
      parts.push(
        <em key={key} className="italic text-zinc-300">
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
      nodes.push(<hr key={`hr-${i}`} className="my-8 border-white/[0.08]" />);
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
            className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
          >
            {renderInline(text, onNavigate, `h1-${i}`)}
          </h1>,
        );
      } else if (level === 2) {
        nodes.push(
          <h2
            key={`h2-${i}`}
            className="mt-10 border-b border-white/[0.07] pb-2 text-xl font-semibold tracking-tight text-zinc-100"
          >
            {renderInline(text, onNavigate, `h2-${i}`)}
          </h2>,
        );
      } else {
        nodes.push(
          <h3 key={`h3-${i}`} className="mt-6 text-base font-semibold text-zinc-200">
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
          className="my-5 overflow-x-auto rounded-xl border border-white/[0.08] bg-zinc-950/60"
        >
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead className="border-b border-white/[0.08] bg-white/[0.03] text-xs font-semibold tracking-wide text-zinc-300 uppercase">
              <tr>
                {headers.map((h, idx) => (
                  <th key={idx} className="px-4 py-3">
                    {renderInline(h, onNavigate, `th-${i}-${idx}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-zinc-400">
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
          className="my-5 space-y-2 rounded-r-xl border-l-2 border-indigo-400/70 bg-indigo-500/[0.06] px-5 py-4 text-sm leading-relaxed text-zinc-300"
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
        <ul key={`ul-${i}`} className="my-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-zinc-300">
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
        <ol key={`ol-${i}`} className="my-4 list-decimal space-y-2 pl-6 text-sm leading-relaxed text-zinc-300">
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
      <p key={`p-${i}`} className="my-3.5 text-sm leading-relaxed text-zinc-300">
        {renderInline(paraText, onNavigate, `p-${i}`)}
      </p>,
    );
  }

  return nodes;
}

export function LegalPage({ doc, onNavigate }: LegalPageProps) {
  return (
    <section className="border-b border-white/[0.06] bg-[#09090b] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Morgy.host
        </a>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          {/* Policy Navigation */}
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                Legal &amp; Policies
              </p>
              <nav aria-label="Legal documents" className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
                {LEGAL_DOCS.map((item) => {
                  const active = item.slug === doc.slug;
                  return (
                    <a
                      key={item.slug}
                      href={item.path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.path);
                      }}
                      className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        active
                          ? 'border border-indigo-500/40 bg-indigo-500/15 text-indigo-300'
                          : 'border border-transparent text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                      }`}
                    >
                      {item.shortTitle}
                    </a>
                  );
                })}
              </nav>

              <div className="mt-6 rounded-xl border border-white/[0.07] bg-[#111114] p-4 text-xs text-zinc-400">
                <div className="flex items-center gap-2 font-medium text-zinc-200">
                  <Mail className="h-3.5 w-3.5 text-indigo-400" />
                  Legal &amp; Privacy Contact
                </div>
                <a
                  href="mailto:support@morgy.host"
                  className="mt-1.5 block font-mono text-indigo-400 hover:text-indigo-300"
                >
                  support@morgy.host
                </a>
                <p className="mt-2 leading-relaxed text-zinc-500">
                  Also handles abuse reports, DMCA notices, GDPR/DPDP requests, and EU DSA contact.
                </p>
              </div>
            </div>
          </aside>

          {/* Document Body */}
          <article className="min-w-0 rounded-2xl border border-white/[0.08] bg-[#111114]/90 p-6 sm:p-10 lg:col-span-9">
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-4 py-3 text-xs leading-relaxed text-amber-200/90">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>
                Draft policy template customized for Morgy Host. Provided for operational
                reference and does not constitute legal advice.
              </span>
            </div>

            {renderMarkdown(doc.content, onNavigate)}
          </article>
        </div>
      </div>
    </section>
  );
}
