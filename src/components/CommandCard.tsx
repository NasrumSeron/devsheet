import { useState } from 'react';
import { AlertTriangle, Check, Copy } from 'lucide-react';
import { CommandEntry } from '../types/cheatsheet';

interface CommandCardProps {
  entry: CommandEntry;
  contextLabel?: string;
}

export function CommandCard({ entry, contextLabel }: CommandCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(entry.command);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = entry.command;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="print-break-avoid flex flex-col rounded-xl border border-slate-200 bg-white p-5 transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          {contextLabel && (
            <p className="mb-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              {contextLabel}
            </p>
          )}
          <h3 className="text-[15px] font-semibold leading-snug text-slate-900 dark:text-slate-100">
            {entry.title}
          </h3>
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

      <pre className="mt-3 overflow-x-auto rounded-lg border border-slate-200/80 bg-slate-50 px-3.5 py-3 font-mono text-[13px] leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">
        <code>{entry.command}</code>
      </pre>

      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {entry.explanation}
      </p>

      {entry.example && (
        <div className="mt-3 border-t border-slate-100 pt-2.5 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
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
