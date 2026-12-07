import { ArrowRight, SearchX } from 'lucide-react';
import { TopicId } from '../types/cheatsheet';
import { GroupedSearchResults, LevelFilter } from '../utils/search';
import { CommandCard } from './CommandCard';
import { RecipeCard } from './RecipeCard';

interface SearchResultsViewProps {
  query: string;
  groups: GroupedSearchResults[];
  totalMatches: number;
  levelFilter: LevelFilter;
  onClearSearch: () => void;
  onSelectSuggestion: (term: string) => void;
  onOpenTopic: (id: TopicId) => void;
  onShowAllLevels: () => void;
}

const SUGGESTED_TERMS = [
  'commit',
  'dataframe',
  'chmod',
  'del',
  'train_test_split',
  'keras',
  'requests',
];

export function SearchResultsView({
  query,
  groups,
  totalMatches,
  levelFilter,
  onClearSearch,
  onSelectSuggestion,
  onOpenTopic,
  onShowAllLevels,
}: SearchResultsViewProps) {
  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Global Search ·{' '}
            <span className="font-mono tabular-nums">
              {totalMatches} {totalMatches === 1 ? 'match' : 'matches'}
            </span>
            {levelFilter === 'beginner' && (
              <>
                {' '}
                <span aria-hidden="true">·</span>{' '}
                <span>Beginner filter active</span>
              </>
            )}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Results for “{query}”
          </h1>
        </div>

        <button
          type="button"
          onClick={onClearSearch}
          className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Clear search
        </button>
      </header>

      {totalMatches === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50/70 px-6 py-14 text-center dark:border-slate-800 dark:bg-slate-900/50">
          <SearchX
            className="h-8 w-8 text-slate-400 dark:text-slate-500"
            aria-hidden="true"
          />
          <h2 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">
            No matching commands found
          </h2>
          <p className="mt-1 max-w-md text-sm text-slate-600 dark:text-slate-400">
            Try searching by plain-English intent, an alias, or pick a common term below.
          </p>

          {levelFilter === 'beginner' && (
            <button
              type="button"
              onClick={onShowAllLevels}
              className="mt-4 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-medium text-blue-700 transition-colors hover:bg-blue-100 dark:border-blue-800/70 dark:bg-blue-950/60 dark:text-blue-300"
            >
              Switch filter from Beginner to All
            </button>
          )}

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {SUGGESTED_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => onSelectSuggestion(term)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-700 dark:hover:text-blue-300"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-10">
          {groups.map(({ topic, matches }) => (
            <section key={topic.id} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5 dark:border-slate-800">
                <div className="flex items-baseline gap-2.5">
                  <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {topic.title}
                  </h2>
                  <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500">
                    {matches.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenTopic(topic.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
                >
                  <span>View full {topic.shortTitle} guide</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                {matches.map(({ entry, section }) =>
                  section.kind === 'recipes' ? (
                    <RecipeCard
                      key={entry.id}
                      entry={entry}
                      contextLabel={`I want to… ${section.title}`}
                    />
                  ) : (
                    <CommandCard
                      key={entry.id}
                      entry={entry}
                      contextLabel={section.title}
                    />
                  )
                )}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
