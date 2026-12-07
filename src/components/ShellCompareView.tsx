import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { SHELL_COMPARE_ROWS } from '../data/shellCompare';
import { copyToClipboard } from '../utils/clipboard';

interface CopyableCodeCellProps {
  command: string;
  label: string;
}

function CopyableCodeCell({ command, label }: CopyableCodeCellProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(command);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1.5 dark:border-slate-800 dark:bg-slate-950">
      <div className="min-w-0 flex-1 overflow-x-auto">
        <code className="font-mono text-[12.5px] whitespace-pre text-slate-800 dark:text-slate-100">
          {command}
        </code>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy ${label} command: ${command}`}
        className={`no-print inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
          copied
            ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300'
            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800 dark:hover:text-white'
        }`}
      >
        {copied ? (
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
    </div>
  );
}

export function ShellCompareView() {
  return (
    <div className="space-y-8">
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span>Cross-Shell Lookup</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">
            {SHELL_COMPARE_ROWS.length}{' '}
            {SHELL_COMPARE_ROWS.length === 1 ? 'task' : 'tasks'}
          </span>
        </div>

        <div className="max-w-3xl space-y-2">
          <h1 className="text-balance font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            PowerShell ↔ Bash ↔ CMD
          </h1>
          <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            Side-by-side equivalents for everyday terminal tasks across Windows PowerShell, Linux/macOS Bash, and Windows Command Prompt. Click any Copy button to grab the exact command.
          </p>
        </div>
      </header>

      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-white md:block dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
              <th scope="col" className="w-[22%] px-4 py-3">
                Task
              </th>
              <th scope="col" className="w-[28%] px-4 py-3">
                PowerShell
              </th>
              <th scope="col" className="w-[25%] px-4 py-3">
                Bash
              </th>
              <th scope="col" className="w-[25%] px-4 py-3">
                CMD
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {SHELL_COMPARE_ROWS.map((row) => (
              <tr
                key={row.task}
                className="transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-800/30"
              >
                <td className="px-4 py-3.5 align-middle text-sm font-medium text-slate-900 dark:text-slate-100">
                  {row.task}
                </td>
                <td className="px-4 py-3.5 align-middle">
                  <CopyableCodeCell
                    command={row.powershell}
                    label={`PowerShell (${row.task})`}
                  />
                </td>
                <td className="px-4 py-3.5 align-middle">
                  <CopyableCodeCell
                    command={row.bash}
                    label={`Bash (${row.task})`}
                  />
                </td>
                <td className="px-4 py-3.5 align-middle">
                  <CopyableCodeCell
                    command={row.cmd}
                    label={`CMD (${row.task})`}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Cards */}
      <div className="space-y-4 md:hidden">
        {SHELL_COMPARE_ROWS.map((row) => (
          <article
            key={row.task}
            className="print-break-avoid rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="font-display text-[15px] font-semibold text-slate-900 dark:text-slate-100">
              {row.task}
            </h2>
            <dl className="mt-3 space-y-2.5">
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  PowerShell
                </dt>
                <dd>
                  <CopyableCodeCell
                    command={row.powershell}
                    label={`PowerShell (${row.task})`}
                  />
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Bash
                </dt>
                <dd>
                  <CopyableCodeCell
                    command={row.bash}
                    label={`Bash (${row.task})`}
                  />
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  CMD
                </dt>
                <dd>
                  <CopyableCodeCell
                    command={row.cmd}
                    label={`CMD (${row.task})`}
                  />
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}
