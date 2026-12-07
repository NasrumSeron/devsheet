import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  Download,
  Menu,
  Moon,
  Printer,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { HostOnGitHubModal } from './components/HostOnGitHubModal';
import { SearchResultsView } from './components/SearchResultsView';
import { Sidebar } from './components/Sidebar';
import { TopicView } from './components/TopicView';
import {
  TOPICS,
  TOTAL_ENTRY_COUNT,
  getTopicById,
  isValidTopicId,
} from './data';
import { TopicId } from './types/cheatsheet';
import {
  allTopicsToMarkdown,
  downloadMarkdownFile,
  topicToMarkdown,
} from './utils/exportMarkdown';
import { searchCheatsheets } from './utils/search';

function getInitialTopicId(): TopicId {
  if (typeof window === 'undefined') return 'git';
  const hash = window.location.hash.replace(/^#/, '');
  return isValidTopicId(hash) ? hash : 'git';
}

function getInitialTheme(): 'light' | 'dark' {
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }
  return 'light';
}

export default function App() {
  const [activeTopicId, setActiveTopicId] = useState<TopicId>(getInitialTopicId);
  const [activeSectionFilter, setActiveSectionFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  const [isHostModalOpen, setIsHostModalOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const exportMenuRef = useRef<HTMLDivElement>(null);

  const activeTopic = useMemo(
    () => getTopicById(activeTopicId) ?? TOPICS[0],
    [activeTopicId]
  );

  const isSearching = searchQuery.trim().length > 0;
  const searchResults = useMemo(
    () => searchCheatsheets(TOPICS, searchQuery),
    [searchQuery]
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('devsheet-theme', theme);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [theme]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (isValidTopicId(hash)) {
        setActiveTopicId(hash);
        setActiveSectionFilter('all');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTypingField =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInputRef.current?.focus();
      } else if (event.key === '/' && !isTypingField) {
        event.preventDefault();
        searchInputRef.current?.focus();
      } else if (event.key === 'Escape') {
        if (isExportMenuOpen) {
          setIsExportMenuOpen(false);
        } else if (isMobileNavOpen) {
          setIsMobileNavOpen(false);
        } else if (document.activeElement === searchInputRef.current) {
          if (searchQuery) {
            setSearchQuery('');
          } else {
            searchInputRef.current?.blur();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isExportMenuOpen, isMobileNavOpen, searchQuery]);

  useEffect(() => {
    if (!isExportMenuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        exportMenuRef.current &&
        !exportMenuRef.current.contains(event.target as Node)
      ) {
        setIsExportMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isExportMenuOpen]);

  const handleSelectTopic = (id: TopicId) => {
    setActiveTopicId(id);
    setActiveSectionFilter('all');
    setSearchQuery('');
    setIsMobileNavOpen(false);
    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, '', `#${id}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToSection = (sectionId: string) => {
    setActiveSectionFilter('all');
    setIsMobileNavOpen(false);
    window.requestAnimationFrame(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleDownloadCurrentMarkdown = () => {
    downloadMarkdownFile(
      `devsheet-${activeTopic.id}.md`,
      topicToMarkdown(activeTopic)
    );
    setIsExportMenuOpen(false);
  };

  const handleDownloadAllMarkdown = () => {
    downloadMarkdownFile(
      'devsheet-complete-reference.md',
      allTopicsToMarkdown(TOPICS)
    );
    setIsExportMenuOpen(false);
  };

  const handlePrint = () => {
    setIsExportMenuOpen(false);
    window.setTimeout(() => window.print(), 60);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Sidebar
        activeTopic={activeTopic}
        onSelectTopic={handleSelectTopic}
        onJumpToSection={handleJumpToSection}
        onOpenHostModal={() => {
          setIsMobileNavOpen(false);
          setIsHostModalOpen(true);
        }}
        isMobileOpen={isMobileNavOpen}
        onCloseMobile={() => setIsMobileNavOpen(false)}
        isSearching={isSearching}
      />

      <div className="print-full-width flex min-h-screen flex-col lg:pl-[264px]">
        <header className="no-print sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xs sm:px-6 dark:border-slate-800 dark:bg-slate-950/95">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileNavOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>

            <nav
              aria-label="Breadcrumb"
              className="hidden items-center gap-1.5 text-sm whitespace-nowrap sm:flex"
            >
              <span className="font-medium text-slate-400 dark:text-slate-500">
                DevSheet
              </span>
              <span
                className="text-slate-300 dark:text-slate-700"
                aria-hidden="true"
              >
                /
              </span>
              {isSearching ? (
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  Search
                </span>
              ) : activeTopic.parentId === 'python' ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleSelectTopic('python')}
                    className="font-medium text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  >
                    Python
                  </button>
                  <span
                    className="text-slate-300 dark:text-slate-700"
                    aria-hidden="true"
                  >
                    /
                  </span>
                  <span className="font-medium text-slate-900 dark:text-slate-100">
                    {activeTopic.shortTitle}
                  </span>
                </>
              ) : (
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  {activeTopic.shortTitle}
                </span>
              )}
            </nav>
          </div>

          <div className="flex flex-1 items-center justify-end gap-2.5 sm:gap-3">
            <div className="relative w-full max-w-xs sm:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search commands or purpose..."
                aria-label="Search all commands and explanations"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-12 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-950"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[11px] text-slate-400 sm:inline-block dark:border-slate-700 dark:bg-slate-950 dark:text-slate-500">
                  /
                </kbd>
              )}
            </div>

            <div className="relative shrink-0" ref={exportMenuRef}>
              <button
                type="button"
                onClick={() => setIsExportMenuOpen((open) => !open)}
                aria-expanded={isExportMenuOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Export</span>
                <ChevronDown className="h-3 w-3 text-slate-400" aria-hidden="true" />
              </button>

              {isExportMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-800 dark:bg-slate-900"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleDownloadCurrentMarkdown}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Download className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>Download {activeTopic.shortTitle} (.md)</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleDownloadAllMarkdown}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Download className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>Download Full Handbook (.md)</span>
                  </button>
                  <div className="my-1 border-t border-slate-100 dark:border-slate-800" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handlePrint}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Printer className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>Print / Save as PDF</span>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-8 sm:py-10">
          {isSearching ? (
            <SearchResultsView
              query={searchQuery.trim()}
              groups={searchResults.groups}
              totalMatches={searchResults.totalMatches}
              onClearSearch={() => setSearchQuery('')}
              onSelectSuggestion={(term) => setSearchQuery(term)}
              onOpenTopic={handleSelectTopic}
            />
          ) : (
            <TopicView
              topic={activeTopic}
              activeSectionFilter={activeSectionFilter}
              onSelectSectionFilter={setActiveSectionFilter}
              onSelectTopic={handleSelectTopic}
            />
          )}
        </main>

        <footer className="no-print border-t border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/30">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-slate-500 sm:px-8 dark:text-slate-400">
            <p>
              DevSheet ·{' '}
              <span className="font-mono tabular-nums">
                {TOPICS.length} guides · {TOTAL_ENTRY_COUNT} commands
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={handlePrint}
                className="transition-colors hover:text-slate-900 dark:hover:text-white"
              >
                Print View
              </button>
              <button
                type="button"
                onClick={handleDownloadAllMarkdown}
                className="transition-colors hover:text-slate-900 dark:hover:text-white"
              >
                Download All (.md)
              </button>
              <button
                type="button"
                onClick={() => setIsHostModalOpen(true)}
                className="transition-colors hover:text-slate-900 dark:hover:text-white"
              >
                GitHub Pages Setup
              </button>
            </div>
          </div>
        </footer>
      </div>

      <HostOnGitHubModal
        isOpen={isHostModalOpen}
        onClose={() => setIsHostModalOpen(false)}
      />
    </div>
  );
}
