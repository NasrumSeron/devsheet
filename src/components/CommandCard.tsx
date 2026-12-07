import { useState } from 'react';
import { AlertTriangle, Check, Copy } from 'lucide-react';
import { CommandEntry, CommandRisk } from '../types/cheatsheet';
import { copyToClipboard } from '../utils/clipboard';

interface CommandCardProps {
  entry: CommandEntry;
  contextLabel?: string;
}

const RISK_META: Record<
  CommandRisk,
  { label: string; className: string }
> = {
  safe: {
    label: 'Safe',
    className:
      'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300',
  },
  changes: {
    label: 'Changes files',
    className:
      'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/50 dark:text-blue-300',
  },
  destructive: {
    label: 'Destructive',
    className:
      'border-red-200 bg-red-50 text-red-700 dark:border-red-800/70 dark:bg-red-950/50 dark:text-red-300',
  },
};

export function RiskTag({ risk }: { risk: CommandRisk }) {
  const meta = RISK_META[risk];
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${meta.className}`}
    >
      {meta.label}
    </span>
  );
}

export function AlternativesBox({
  alternatives,
}: {
  alternatives: NonNullable<CommandEntry['alternatives']>;
}) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (alternatives.length === 0) return null;

  const handleCopyAlt = async (command: string, index: number) => {
    const ok = await copyToClipboard(command);
    if (ok) {
      setCopiedIndex(index);
      window.setTimeout(() => {
        setCopiedIndex((prev) => (prev === index ? null : prev));
      }, 1800);
    }
  };

  return (
    <div className="mt-2.5 rounded-lg border border-sky-200 bg-sky-50/60 p-3 dark:border-sky-900/60 dark:bg-sky-950/25">
      <p className="text-xs font-semibold uppercase tracking-wide text-sky-800 dark:text-sky-300">
        You can also use
      </p>
      <ul className="mt-2 space-y-2">
        {alternatives.map((alt, idx) => {
          const isCopied = copiedIndex === idx;
          return (
            <li
              key={`${alt.command}-${idx}`}
              className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-2.5">
                <div className="min-w-0 max-w-full overflow-x-auto rounded-md border border-slate-200/70 bg-white px-2.5 py-1.5 dark:border-slate-800 dark:bg-slate-900">
                  <code className="font-mono text-[12.5px] whitespace-pre text-slate-800 dark:text-slate-100">
                    {alt.command}
                  </code>
                </div>
                {alt.note && (
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {alt.note}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleCopyAlt(alt.command, idx)}
                aria-label={`Copy alternative command ${alt.command}`}
                className={`no-print inline-flex w-fit shrink-0 items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isCopied
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                {isCopied ? (
                  <>
                    <Check className="h-3 w-3" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function CommandCard({ entry, contextLabel }: CommandCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(entry.command);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <article className="print-break-avoid flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-5 transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          {contextLabel && (
            <p className="mb-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              {contextLabel}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[15px] font-semibold leading-snug text-slate-900 dark:text-slate-100">
              {entry.title}
            </h3>
            {entry.risk && <RiskTag risk={entry.risk} />}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy command for ${entry.title}`}
          className={`no-print inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
            copied
              ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300'
              : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800 dark:hover:text-white'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <pre className="mt-3 max-w-full overflow-x-auto rounded-lg border border-slate-200/80 bg-slate-50 px-3.5 py-3 font-mono text-[13px] leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">
        <code>{entry.command}</code>
      </pre>

      {entry.alternatives && entry.alternatives.length > 0 && (
        <AlternativesBox alternatives={entry.alternatives} />
      )}

      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {entry.explanation}
      </p>

      {entry.example && (
        <div className="mt-3 overflow-x-auto border-t border-slate-100 pt-2.5 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
          <span className="font-medium text-slate-700 dark:text-slate-300">
            Example:{' '}
          </span>
          <code className="font-mono text-slate-700 dark:text-slate-200">
            {entry.example}
          </code>
        </div>
      )}

      {entry.caution && (
        <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200/90 bg-amber-50/70 px-3 py-2 text-xs leading-relaxed text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
          <AlertTriangle
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
            aria-hidden="true"
          />
          <span>
            <strong className="font-semibold">Caution: </strong>
            {entry.caution}
          </span>
        </div>
      )}
    </article>
  );
}
