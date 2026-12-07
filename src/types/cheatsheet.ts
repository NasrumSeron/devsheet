export type TopicId =
  | 'git'
  | 'powershell'
  | 'bash'
  | 'python'
  | 'scikit-learn'
  | 'tensorflow';

export interface CommandEntry {
  id: string;
  title: string;
  command: string;
  explanation: string;
  example?: string;
  caution?: string;
  keywords: string[];
}

export interface CheatsheetSection {
  id: string;
  title: string;
  libraryName?: string;
  purpose: string;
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
