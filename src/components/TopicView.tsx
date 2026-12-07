import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PYTHON_EXPANSIONS, countTopicEntries } from '../data';
import { CheatsheetTopic, TopicId } from '../types/cheatsheet';
import { LevelFilter, matchesLevelFilter } from '../utils/search';
import { CommandCard } from './CommandCard';
import { RecipeCard } from './RecipeCard';

interface TopicViewProps {
  topic: CheatsheetTopic;
  activeSectionFilter: string;
  levelFilter: LevelFilter;
  onSelectSectionFilter: (sectionId: string) => void;
  onSelectTopic: (id: TopicId) => void;
}

export function TopicView({
  topic,
  activeSectionFilter,
  levelFilter,
  onSelectSectionFilter,
  onSelectTopic,
}: TopicViewProps) {
  const filteredSections = topic.sections
    .map((section) => ({
      ...section,
      entries: section.entries.filter((entry) =>
        matchesLevelFilter(entry, levelFilter)
      ),
    }))
    .filter((section) => section.entries.length > 0);

  const totalVisibleCommands = filteredSections.reduce(
    (sum, sec) => sum + sec.entries.length,
    0
  );

  const visibleSections =
    activeSectionFilter === 'all'
      ? filteredSections
      : filteredSections.filter((s) => s.id === activeSectionFilter);

  return (
    <div className="space-y-10">
      <header className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>{topic.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {totalVisibleCommands} references
            </span>
          </div>

          {topic.parentId === 'python' && (
            <button
              type="button"
              onClick={() => onSelectTopic('python')}
              className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 transition-colors hover:text-blue-700 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Python Core &amp; Libraries</span>
            </button>
          )}
        </div>

        <div className="max-w-3xl space-y-2.5">
          <h1 className="text-balance font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {topic.title}
          </h1>
          <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            {topic.summary}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-slate-50/70 p-5 md:grid-cols-2 md:divide-x md:divide-slate-200 dark:border-slate-800 dark:bg-slate-900/60 dark:md:divide-slate-800">
          <div className="space-y-1">
            <h2 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              When to use it
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {topic.whenToUse}
            </p>
          </div>

          <div className="space-y-1 md:pl-6">
            <h2 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              In plain English
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {topic.everydayAnalogy}
            </p>
          </div>
        </div>

        {filteredSections.length > 1 && (
          <div
            role="tablist"
            aria-label="Filter sections"
            className="no-print flex items-center gap-1 overflow-x-auto rounded-lg border border-slate-200 bg-slate-100/70 p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeSectionFilter === 'all'}
              onClick={() => onSelectSectionFilter('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                activeSectionFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              All sections
            </button>
            {filteredSections.map((section) => {
              const label =
                section.kind === 'recipes'
                  ? `I want to… ${section.title}`
                  : (section.libraryName ?? section.title);
              const selected = activeSectionFilter === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectSectionFilter(section.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    selected
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      <div className="space-y-12">
        {visibleSections.map((section, idx) => {
          const isRecipes = section.kind === 'recipes';
          const sectionTitle = isRecipes
            ? `I want to… ${section.title}`
            : `${String(idx + 1).padStart(2, '0')}. ${section.title}`;

          return (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-20 space-y-4"
            >
              <div className="border-b border-slate-200 pb-3 dark:border-slate-800">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                    {sectionTitle}
                  </h2>
                  <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500">
                    {section.entries.length}{' '}
                    {isRecipes
                      ? section.entries.length === 1
                        ? 'recipe'
                        : 'recipes'
                      : section.entries.length === 1
                        ? 'item'
                        : 'items'}
                  </span>
                </div>
                <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {section.purpose}
                </p>
              </div>

              <div
                className={
                  isRecipes && section.entries.length === 1
                    ? 'grid grid-cols-1 gap-4 lg:max-w-3xl'
                    : 'grid grid-cols-1 gap-4 xl:grid-cols-2'
                }
              >
                {section.entries.map((entry) =>
                  isRecipes ? (
                    <RecipeCard key={entry.id} entry={entry} />
                  ) : (
                    <CommandCard key={entry.id} entry={entry} />
                  )
                )}
              </div>
            </section>
          );
        })}
      </div>

      {topic.id === 'python' && (
        <section
          aria-labelledby="ml-expansions-heading"
          className="no-print border-t border-slate-200 pt-10 dark:border-slate-800"
        >
          <div className="max-w-2xl space-y-1.5">
            <h2
              id="ml-expansions-heading"
              className="font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-white"
            >
              Specialized Python ML Expansions
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Ready to move from general Python data analysis into machine learning? Open either dedicated expansion guide below.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {PYTHON_EXPANSIONS.map((exp) => (
              <button
                key={exp.id}
                type="button"
                onClick={() => onSelectTopic(exp.id)}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors duration-150 hover:border-blue-300 hover:bg-blue-50/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700/70 dark:hover:bg-blue-950/20"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {exp.categoryLabel} ·{' '}
                    <span className="font-mono tabular-nums">
                      {countTopicEntries(exp)} references
                    </span>
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {exp.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {exp.summary}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition-transform duration-150 group-hover:translate-x-0.5 dark:text-blue-400">
                  <span>Open {exp.shortTitle} guide</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
