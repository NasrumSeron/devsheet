import {
  ArrowLeftRight,
  BookOpen,
  Code2,
  CornerDownRight,
  GitBranch,
  Globe,
  Terminal,
  TerminalSquare,
  X,
  Container,
  Database,
} from 'lucide-react';
import { CORE_TOPICS, PYTHON_EXPANSIONS } from '../data';
import { SHELL_COMPARE_ROWS } from '../data/shellCompare';
import { CheatsheetTopic, PageId, TopicId } from '../types/cheatsheet';
import { LevelFilter, matchesLevelFilter } from '../utils/search';

interface SidebarProps {
  activePageId: PageId;
  activeTopic?: CheatsheetTopic;
  levelFilter: LevelFilter;
  onSelectPage: (id: PageId) => void;
  onJumpToSection: (sectionId: string) => void;
  onOpenHostModal: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  isSearching: boolean;
}

function TopicIcon({ id }: { id: TopicId }) {
  const cls = 'h-4 w-4 shrink-0';
  switch (id) {
    case 'git':
      return <GitBranch className={cls} aria-hidden="true" />;
    case 'powershell':
      return <TerminalSquare className={cls} aria-hidden="true" />;
    case 'bash':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'python':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'docker':
      return <Container className={cls} aria-hidden="true" />;
    case 'sql':
      return <Database className={cls} aria-hidden="true" />;
    default:
      return (
        <CornerDownRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      );
  }
}

function countVisibleEntries(
  topic: CheatsheetTopic,
  levelFilter: LevelFilter
): number {
  return topic.sections.reduce(
    (sum, sec) =>
      sum +
      sec.entries.filter((entry) => matchesLevelFilter(entry, levelFilter))
        .length,
    0
  );
}

export function Sidebar({
  activePageId,
  activeTopic,
  levelFilter,
  onSelectPage,
  onJumpToSection,
  onOpenHostModal,
  isMobileOpen,
  onCloseMobile,
  isSearching,
}: SidebarProps) {
  const visibleSections = activeTopic
    ? activeTopic.sections.filter((sec) =>
        sec.entries.some((entry) => matchesLevelFilter(entry, levelFilter))
      )
    : [];

  const navContent = (
    <div className="flex h-full flex-col bg-slate-50/80 dark:bg-slate-900/90">
      <div className="flex h-14 items-center justify-between border-b border-slate-200 px-5 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onSelectPage('git')}
          className="flex items-center gap-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <BookOpen
            className="h-4 w-4 text-blue-600 dark:text-blue-400"
            aria-hidden="true"
          />
          <span className="font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap dark:text-white">
            DevSheet
          </span>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation"
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <nav
        aria-label="Reference guides"
        className="flex-1 overflow-y-auto px-3 py-5"
      >
        <p className="px-2.5 pb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          Core References
        </p>

        <ul className="space-y-1">
          {CORE_TOPICS.map((topic) => {
            const isActive = !isSearching && activePageId === topic.id;
            const entryCount = countVisibleEntries(topic, levelFilter);
            const isPython = topic.id === 'python';

            return (
              <li key={topic.id}>
                <button
                  type="button"
                  onClick={() => onSelectPage(topic.id)}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                      : 'text-slate-700 hover:bg-slate-200/60 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5 whitespace-nowrap">
                    <TopicIcon id={topic.id} />
                    <span>{topic.shortTitle}</span>
                  </span>
                  <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500">
                    {entryCount}
                  </span>
                </button>

                {isPython && (
                  <div className="mt-1.5 ml-4 border-l border-slate-200 pl-2.5 dark:border-slate-800">
                    <p className="px-2 pb-1 pt-0.5 text-[11px] font-medium text-slate-400 dark:text-slate-500">
                      ML Expansions
                    </p>
                    <ul className="space-y-1">
                      {PYTHON_EXPANSIONS.map((exp) => {
                        const isExpActive =
                          !isSearching && activePageId === exp.id;
                        return (
                          <li key={exp.id}>
                            <button
                              type="button"
                              onClick={() => onSelectPage(exp.id)}
                              className={`flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                                isExpActive
                                  ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                                  : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-white'
                              }`}
                            >
                              <span className="flex items-center gap-2 whitespace-nowrap">
                                <TopicIcon id={exp.id} />
                                <span>{exp.shortTitle}</span>
                              </span>
                              <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500">
                                {countVisibleEntries(exp, levelFilter)}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
          <p className="px-2.5 pb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            Quick Compare
          </p>
          <button
            type="button"
            onClick={() => onSelectPage('shell-compare')}
            className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              !isSearching && activePageId === 'shell-compare'
                ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                : 'text-slate-700 hover:bg-slate-200/60 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white'
            }`}
          >
            <span className="flex min-w-0 items-center gap-2">
              <ArrowLeftRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">PowerShell ↔ Bash ↔ CMD</span>
            </span>
            <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500">
              {SHELL_COMPARE_ROWS.length}
            </span>
          </button>
        </div>

        {!isSearching && activeTopic && visibleSections.length > 0 && (
          <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
            <p className="px-2.5 pb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              On This Page
            </p>
            <ul className="space-y-0.5">
              {visibleSections.map((section) => (
                <li key={section.id}>
                  <button
                    type="button"
                    onClick={() => onJumpToSection(section.id)}
                    className="block w-full truncate rounded-md px-2.5 py-1.5 text-left text-[13px] text-slate-600 transition-colors duration-150 hover:bg-slate-200/60 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-slate-100"
                  >
                    {section.kind === 'recipes'
                      ? `I want to… ${section.title}`
                      : section.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      <div className="border-t border-slate-200 p-3 dark:border-slate-800">
        <button
          type="button"
          onClick={onOpenHostModal}
          className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors duration-150 hover:border-slate-300 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white"
        >
          <span className="flex items-center gap-2 whitespace-nowrap">
            <Globe
              className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400"
              aria-hidden="true"
            />
            <span>Host on GitHub Pages</span>
          </span>
          <span className="text-slate-400 dark:text-slate-500">Guide</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="no-print hidden w-[264px] shrink-0 border-r border-slate-200 lg:fixed lg:inset-y-0 lg:left-0 lg:block dark:border-slate-800">
        {navContent}
      </aside>

      {isMobileOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[272px] max-w-[82vw] border-r border-slate-200 shadow-xl dark:border-slate-800">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
