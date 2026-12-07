export type TopicId =
  | 'git'
  | 'powershell'
  | 'bash'
  | 'docker'
  | 'sql'
  | 'python'
  | 'scikit-learn'
  | 'tensorflow'
  | 'matplotlib';

export type PageId = TopicId | 'shell-compare';

export type CommandRisk = 'safe' | 'changes' | 'destructive';
export type CommandLevel = 'beginner' | 'next';
export type SectionKind = 'commands' | 'recipes';

export interface CommandAlternative {
  command: string;
  note?: string;
}

export interface CommandEntry {
  id: string;
  title: string;
  command: string;
  explanation: string;
  example?: string;
  caution?: string;
  keywords: string[];
  alternatives?: CommandAlternative[];
  risk?: CommandRisk;
  level?: CommandLevel;
}

export interface CheatsheetSection {
  id: string;
  title: string;
  libraryName?: string;
  purpose: string;
  kind?: SectionKind;
  entries: CommandEntry[];
}

export interface CheatsheetTopic {
  id: TopicId;
  title: string;
  shortTitle: string;
  categoryLabel: string;
  group: 'core' | 'expansion';
  parentId?: TopicId;
  summary: string;
  whenToUse: string;
  everydayAnalogy: string;
  sections: CheatsheetSection[];
}

export interface ShellCompareRow {
  task: string;
  powershell: string;
  bash: string;
  cmd: string;
}
