import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';

interface HostOnGitHubModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PUSH_SNIPPET = `git init
git add .
git commit -m "Publish DevSheet reference guide"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main`;

export function HostOnGitHubModal({ isOpen, onClose }: HostOnGitHubModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PUSH_SNIPPET);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="host-modal-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="host-modal-title"
              className="text-lg font-bold text-slate-900 dark:text-white"
            >
              Publish DevSheet on GitHub Pages
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              This project is pre-configured with relative asset paths and an automated GitHub Actions deployment workflow.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ol className="mt-5 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            <span className="font-semibold text-slate-900 dark:text-white">
              1. Create a public GitHub repository
            </span>{' '}
            (for example, <code className="font-mono text-xs">devsheet</code>) on github.com.
          </li>
          <li>
            <span className="font-semibold text-slate-900 dark:text-white">
              2. Push this project to your repository:
            </span>
            <div className="relative mt-2">
              <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3.5 pr-20 font-mono text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">
                <code>{PUSH_SNIPPET}</code>
              </pre>
              <button
                type="button"
                onClick={handleCopy}
                className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </li>
          <li>
            <span className="font-semibold text-slate-900 dark:text-white">
              3. Enable GitHub Pages in repository settings:
            </span>{' '}
            Go to <span className="font-medium">Settings → Pages</span> and set{' '}
            <span className="font-medium">Build and deployment → Source</span> to{' '}
            <code className="font-mono text-xs">GitHub Actions</code>.
          </li>
          <li>
            <span className="font-semibold text-slate-900 dark:text-white">
              4. Access your live site:
            </span>{' '}
            Every push to <code className="font-mono text-xs">main</code> automatically builds and publishes your guide at{' '}
            <code className="font-mono text-xs">
              https://&lt;your-username&gt;.github.io/&lt;repo-name&gt;/
            </code>
            .
          </li>
        </ol>

        <div className="mt-6 flex items-center justify-end border-t border-slate-100 pt-4 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
