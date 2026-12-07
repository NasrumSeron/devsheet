import { CheatsheetSection, CheatsheetTopic, CommandEntry } from '../types/cheatsheet';

export interface SearchMatch {
  topic: CheatsheetTopic;
  section: CheatsheetSection;
  entry: CommandEntry;
}

export interface GroupedSearchResults {
  topic: CheatsheetTopic;
  matches: SearchMatch[];
}

export function searchCheatsheets(
  topics: CheatsheetTopic[],
  rawQuery: string
): { groups: GroupedSearchResults[]; totalMatches: number } {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return { groups: [], totalMatches: 0 };
  }

  const tokens = query.split(/\s+/).filter(Boolean);
  const groups: GroupedSearchResults[] = [];
  let totalMatches = 0;

  for (const topic of topics) {
    const matches: SearchMatch[] = [];
    for (const section of topic.sections) {
      for (const entry of section.entries) {
        const haystack = [
          topic.title,
          topic.shortTitle,
          topic.categoryLabel,
          section.title,
          section.libraryName ?? '',
          entry.title,
          entry.command,
          entry.explanation,
          entry.example ?? '',
          entry.caution ?? '',
          ...entry.keywords,
        ]
          .join(' ')
          .toLowerCase();

        const isMatch = tokens.every((token) => haystack.includes(token));
        if (isMatch) {
          matches.push({ topic, section, entry });
        }
      }
    }

    if (matches.length > 0) {
      groups.push({ topic, matches });
      totalMatches += matches.length;
    }
  }

  return { groups, totalMatches };
}
