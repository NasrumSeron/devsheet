import { CheatsheetTopic, TopicId } from '../types/cheatsheet';
import { bashTopic } from './bash';
import { gitTopic } from './git';
import { powershellTopic } from './powershell';
import { pythonTopic } from './python';
import { scikitLearnTopic, tensorflowTopic } from './pythonExpansions';

export const TOPICS: CheatsheetTopic[] = [
  gitTopic,
  powershellTopic,
  bashTopic,
  pythonTopic,
  scikitLearnTopic,
  tensorflowTopic,
];

export const CORE_TOPICS = TOPICS.filter((t) => t.group === 'core');
export const PYTHON_EXPANSIONS = TOPICS.filter((t) => t.parentId === 'python');

export function getTopicById(id: string): CheatsheetTopic | undefined {
  return TOPICS.find((t) => t.id === id);
}

export function isValidTopicId(id: string): id is TopicId {
  return TOPICS.some((t) => t.id === id);
}

export function countTopicEntries(topic: CheatsheetTopic): number {
  return topic.sections.reduce((acc, sec) => acc + sec.entries.length, 0);
}

export const TOTAL_ENTRY_COUNT = TOPICS.reduce(
  (acc, topic) => acc + countTopicEntries(topic),
  0
);
