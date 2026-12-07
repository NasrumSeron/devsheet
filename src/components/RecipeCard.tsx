import { useState } from 'react';
import { AlertTriangle, Check, Copy } from 'lucide-react';
import { CommandEntry } from '../types/cheatsheet';
import { copyToClipboard } from '../utils/clipboard';
import { AlternativesBox, RiskTag } from './CommandCard';

interface RecipeCardProps {
  entry: CommandEntry;
  contextLabel?: string;
}

interface ParsedStep {
  stepNumber: number;
  comment?: string;
  command: string;
}

function parseRecipeLines(rawCommand: string): {
  steps: ParsedStep[];
  trailingComments: string[];
} {
  const lines = rawCommand
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const steps: ParsedStep[] = [];
  let pendingComments: string[] = [];

  for (const line of lines) {
    if (line.startsWith('#')) {
      const cleaned = line.replace(/^#+\s*/, '').trim();
      if (cleaned) {
        pendingComments.push(cleaned);
      }
    } else {
      steps.push({
        stepNumber: steps.length + 1,
        comment:
          pendingComments.length > 0 ? pendingComments.join(' · ') : undefined,
        command: line,
      });
      pendingComments = [];
    }
  }

  return { steps, trailingComments: pendingComments };
}

export function RecipeCard({ entry, contextLabel }: RecipeCardProps) {
  const [copied, setCopied] = useState(false);
  const { steps, trailingComments } = parseRecipeLines(entry.command);

  const handleCopyAll = async () => {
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
          onClick={handleCopyAll}
          aria-label={`Copy all steps for ${entry.title}`}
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
              <span>Copy all</span>
            </>
          )}
        </button>
      </div>

      <ol className="mt-4 space-y-3">
        {steps.map((step) => (
          <li key={step.stepNumber} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 font-mono text-xs font-semibold tabular-nums text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {step.stepNumber}
            </span>
            <div className="min-w-0 flex-1 space-y-1.5">
              {step.comment && (
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  {step.comment}
                </p>
              )}
              <pre className="max-w-full overflow-x-auto rounded-lg border border-slate-200/80 bg-slate-50 px-3 py-2 font-mono text-[13px] leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">
                <code>{step.command}</code>
              </pre>
            </div>
          </li>
        ))}
      </ol>

      {trailingComments.length > 0 && (
        <div className="mt-2.5 space-y-1 pl-9 text-xs text-slate-500 dark:text-slate-400">
          {trailingComments.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>
      )}

      {entry.alternatives && entry.alternatives.length > 0 && (
        <AlternativesBox alternatives={entry.alternatives} />
      )}

      <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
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
