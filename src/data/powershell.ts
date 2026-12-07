import { CheatsheetTopic } from '../types/cheatsheet';

export const powershellTopic: CheatsheetTopic = {
  id: 'powershell',
  title: 'PowerShell',
  shortTitle: 'PowerShell',
  categoryLabel: 'Windows Shell & Automation',
  group: 'core',
  summary:
    'Microsoft’s modern command-line shell and scripting language. Unlike plain text shells, PowerShell passes structured data objects between commands, making filtering and Windows administration clean and predictable.',
  whenToUse:
    'Use PowerShell on Windows (or cross-platform via PowerShell 7) to manage files, inspect running apps and services, automate repetitive office/IT tasks, and run developer tools.',
  everydayAnalogy:
    'If Windows File Explorer is clicking buttons by hand, PowerShell is giving Windows exact Verb-Noun instructions (like Get-ChildItem or Copy-Item) that you can filter like an Excel table.',
  sections: [
    {
      id: 'ps-navigation',
      title: 'Navigation & File Management',
      purpose:
        'Move between folders, inspect directory contents, and create, copy, move, or delete files safely.',
      entries: [
        {
          id: 'ps-location',
          title: 'See current folder & move around',
          command: 'Get-Location\nSet-Location C:\\Projects',
          explanation:
            'Displays where you currently are (alias: pwd) and changes to another folder (alias: cd).',
          example: 'cd ..   # Go up one parent folder',
          keywords: ['pwd', 'cd', 'location', 'folder', 'navigate', 'directory'],
        },
        {
          id: 'ps-list',
          title: 'List files and folders',
          command: 'Get-ChildItem -Force',
          explanation:
            'Shows everything inside the current folder, including hidden files (-Force). Add -Recurse to search subfolders too.',
          example: 'Get-ChildItem -Filter *.log -Recurse',
          keywords: ['ls', 'dir', 'list', 'files', 'hidden', 'recurse'],
        },
        {
          id: 'ps-new-item',
          title: 'Create a new folder or empty file',
          command:
            'New-Item -ItemType Directory -Name "Reports"\nNew-Item -ItemType File -Name "notes.txt"',
          explanation:
            'Creates either a folder (alias: mkdir) or a blank file with a clear, self-describing command.',
          keywords: ['mkdir', 'create', 'folder', 'file', 'new'],
        },
        {
          id: 'ps-copy-move',
          title: 'Copy or move/rename files',
          command:
            'Copy-Item source.txt backup.txt\nMove-Item old.txt Archive\\new.txt',
          explanation:
            'Duplicates files or folders (-Recurse for folders) or moves/renames them to a new path.',
          keywords: ['copy', 'move', 'rename', 'cp', 'mv'],
        },
        {
          id: 'ps-remove',
          title: 'Delete files or folders',
          command: 'Remove-Item temp.txt\nRemove-Item .\\build -Recurse -Force',
          explanation:
            'Removes files or entire folders. Add -WhatIf first to preview what would be deleted without touching anything.',
          example: 'Remove-Item *.tmp -WhatIf',
          caution:
            'Deleted items bypass the Windows Recycle Bin permanently. Test complex deletions with -WhatIf first.',
          keywords: ['rm', 'del', 'delete', 'remove', 'whatif'],
        },
      ],
    },
    {
      id: 'ps-reading',
      title: 'Reading & Searching Files',
      purpose:
        'Read text files, watch live log updates, and search across dozens of files for a keyword.',
      entries: [
        {
          id: 'ps-get-content',
          title: 'Read a text file or watch live logs',
          command: 'Get-Content app.log -Tail 25 -Wait',
          explanation:
            'Prints the contents of a file (alias: cat). Adding -Tail 25 -Wait shows the last 25 lines and updates live as new lines arrive.',
          example: 'Get-Content config.json',
          keywords: ['read', 'cat', 'tail', 'log', 'view', 'content'],
        },
        {
          id: 'ps-select-string',
          title: 'Search for text inside files',
          command: 'Select-String -Path "*.log" -Pattern "ERROR"',
          explanation:
            'Finds every line matching a word or pattern across one or more files—PowerShell’s equivalent of grep.',
          example: 'Get-ChildItem -Recurse *.py | Select-String "import pandas"',
          keywords: ['search', 'grep', 'find', 'pattern', 'text', 'string'],
        },
        {
          id: 'ps-out-file',
          title: 'Save command output to a file or CSV',
          command:
            'Get-Process | Export-Csv processes.csv -NoTypeInformation',
          explanation:
            'Exports structured command results straight into an Excel-ready CSV file (or use Set-Content / Out-File for plain text).',
          keywords: ['export', 'csv', 'save', 'write', 'file'],
        },
      ],
    },
    {
      id: 'ps-pipeline',
      title: 'Pipelines & Filtering Objects',
      purpose:
        'Chain commands together using the pipe (|) symbol to filter, sort, and pick only the columns you care about.',
      entries: [
        {
          id: 'ps-where',
          title: 'Filter items matching a condition',
          command: 'Get-ChildItem | Where-Object { $_.Length -gt 1MB }',
          explanation:
            'Passes each item (represented by $_) through a rule and keeps only matches—here, files larger than 1 megabyte.',
          keywords: ['where', 'filter', 'pipe', 'pipeline', 'size', 'condition'],
        },
        {
          id: 'ps-select-sort',
          title: 'Pick columns and sort results',
          command:
            'Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name, CPU',
          explanation:
            'Sorts running programs by highest CPU usage and prints only the top 5 names and CPU totals.',
          keywords: ['sort', 'select', 'top', 'columns', 'table'],
        },
        {
          id: 'ps-foreach',
          title: 'Run an action on every item in a list',
          command:
            'Get-ChildItem *.txt | ForEach-Object { Rename-Item $_ "old_$($_.Name)" }',
          explanation:
            'Loops through every file piped in and performs a batch action—great for bulk renaming or processing.',
          keywords: ['foreach', 'loop', 'batch', 'iterate', 'bulk'],
        },
      ],
    },
    {
      id: 'ps-system',
      title: 'Processes, Services & Help',
      purpose:
        'Check what programs are running, restart Windows services, inspect environment variables, and look up built-in docs.',
      entries: [
        {
          id: 'ps-help',
          title: 'Look up examples for any command',
          command: 'Get-Help Get-ChildItem -Examples',
          explanation:
            'Opens built-in documentation with practical real-world usage examples for any PowerShell command.',
          keywords: ['help', 'docs', 'manual', 'examples', 'learn'],
        },
        {
          id: 'ps-stop-process',
          title: 'Find and stop a frozen program',
          command: 'Get-Process -Name "notepad"\nStop-Process -Name "notepad"',
          explanation:
            'Lists matching running applications by name or ID, and cleanly terminates a stuck process.',
          keywords: ['process', 'kill', 'stop', 'task', 'running'],
        },
        {
          id: 'ps-service',
          title: 'Check or restart a Windows service',
          command:
            'Get-Service -Name "Spooler"\nRestart-Service -Name "Spooler"',
          explanation:
            'Inspects whether a background Windows service is Running or Stopped and restarts it (run PowerShell as Admin to restart).',
          keywords: ['service', 'restart', 'windows', 'background', 'admin'],
        },
        {
          id: 'ps-env',
          title: 'Read or temporarily set environment variables',
          command: '$env:PATH\n$env:API_MODE = "staging"',
          explanation:
            'Views system settings like PATH or sets a temporary variable for the current terminal session.',
          keywords: ['env', 'environment', 'variable', 'path', 'settings'],
        },
      ],
    },
    {
      id: 'ps-network',
      title: 'Networking & Script Execution',
      purpose:
        'Test network connections, fetch web APIs natively, and allow your own .ps1 scripts to run safely.',
      entries: [
        {
          id: 'ps-test-net',
          title: 'Test if a website or port is reachable',
          command: 'Test-NetConnection github.com -Port 443',
          explanation:
            'Checks DNS, ping, and whether a specific network port is open—much more informative than plain ping.',
          keywords: ['network', 'ping', 'port', 'connection', 'test', 'debug'],
        },
        {
          id: 'ps-invoke-rest',
          title: 'Call a web API and auto-parse JSON',
          command: 'Invoke-RestMethod -Uri "https://api.github.com/zen"',
          explanation:
            'Sends an HTTP request to an API and automatically converts JSON responses into usable PowerShell objects.',
          keywords: ['api', 'http', 'rest', 'json', 'curl', 'web'],
        },
        {
          id: 'ps-execution-policy',
          title: 'Allow local scripts to run for your user',
          command:
            'Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned',
          explanation:
            'Unblocks running your own local .ps1 scripts while still requiring internet-downloaded scripts to be signed.',
          keywords: ['script', 'policy', 'ps1', 'permission', 'remotesigned'],
        },
      ],
    },
  ],
};
