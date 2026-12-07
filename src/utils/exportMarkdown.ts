import { CheatsheetTopic, ShellCompareRow } from '../types/cheatsheet';

function getFenceLang(topicId: string): string {
  switch (topicId) {
    case 'git':
    case 'bash':
      return 'bash';
    case 'powershell':
      return 'powershell';
    case 'python':
    case 'scikit-learn':
    case 'tensorflow':
      return 'python';
    default:
      return '';
  }
}

export function topicToMarkdown(topic: CheatsheetTopic): string {
  const lang = getFenceLang(topic.id);
  const lines: string[] = [];

  lines.push(`# ${topic.title} Cheatsheet`);
  lines.push('');
  lines.push(`**Category:** ${topic.categoryLabel}`);
  lines.push('');
  lines.push(`> **What it is:** ${topic.summary}`);
  lines.push('');
  lines.push(`- **When to use it:** ${topic.whenToUse}`);
  lines.push(`- **Plain-English analogy:** ${topic.everydayAnalogy}`);
  lines.push('');

  for (const section of topic.sections) {
    const heading =
      section.kind === 'recipes' ? `I want to… ${section.title}` : section.title;
    lines.push(`## ${heading}`);
    lines.push('');
    lines.push(section.purpose);
    lines.push('');

    for (const entry of section.entries) {
      lines.push(`### ${entry.title}`);
      lines.push('');
      lines.push(`\`\`\`${lang}`);
      lines.push(entry.command);
      lines.push('```');
      lines.push('');
      if (entry.alternatives && entry.alternatives.length > 0) {
        lines.push('**You can also use:**');
        for (const alt of entry.alternatives) {
          const noteSuffix = alt.note ? ` — ${alt.note}` : '';
          lines.push(`- \`${alt.command}\`${noteSuffix}`);
        }
        lines.push('');
      }
      lines.push(entry.explanation);
      if (entry.example) {
        lines.push('');
        lines.push(`**Example:** \`${entry.example}\``);
      }
      if (entry.caution) {
        lines.push('');
        lines.push(`**Caution:** ${entry.caution}`);
      }
      lines.push('');
    }
  }

  return lines.join('\n').trim() + '\n';
}

export function shellCompareToMarkdown(rows: ShellCompareRow[]): string {
  const lines: string[] = [
    '# PowerShell ↔ Bash ↔ CMD Comparison',
    '',
    '| Task | PowerShell | Bash | CMD |',
    '| :--- | :--- | :--- | :--- |',
  ];

  for (const row of rows) {
    lines.push(
      `| ${row.task} | \`${row.powershell}\` | \`${row.bash}\` | \`${row.cmd}\` |`
    );
  }

  return lines.join('\n') + '\n';
}

export function allTopicsToMarkdown(topics: CheatsheetTopic[]): string {
  const header = [
    '# DevSheet — Developer Quick Reference Guide',
    '',
    'A clean, beginner-friendly reference for Git, PowerShell, Linux Bash, Python (Pandas, NumPy, Requests), and specialized Scikit-Learn & TensorFlow ML expansions.',
    '',
    '---',
    '',
  ].join('\n');

  return header + topics.map((t) => topicToMarkdown(t)).join('\n---\n\n');
}

export function downloadMarkdownFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
