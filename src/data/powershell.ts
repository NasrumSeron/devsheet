import { CheatsheetTopic } from '../types/cheatsheet';

export const powershellTopic: CheatsheetTopic = {
  id: 'powershell',
  title: 'PowerShell',
  shortTitle: 'PowerShell',
  categoryLabel: 'Windows Shell & Automation',
  group: 'core',
  summary:
    'Microsoft’s modern command-line shell and scripting language. Short aliases (cd, ls, rm) are fine at the prompt; write full Verb-Noun names in .ps1 scripts. On Linux/macOS, aliases like ls, cp, mv, rm, cat, sort, kill and ps run the native tools instead, so use the full names there. Unlike plain text shells, PowerShell passes structured data objects between commands, making filtering and Windows administration clean and predictable.',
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
          alternatives: [
            {
              "command": "cd C:\\Projects",
              "note": "alias of Set-Location"
            },
            {
              "command": "sl C:\\Projects",
              "note": "short alias"
            },
            {
              "command": "pwd",
              "note": "alias of Get-Location"
            },
            {
              "command": "cd -",
              "note": "PowerShell 7+: back to the previous folder"
            },
            {
              "command": "cd ~",
              "note": "your home folder"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'See current folder & move around',
          command: 'Get-Location\nSet-Location C:\\Projects',
          explanation:
            'Displays where you currently are (alias: pwd) and changes to another folder (alias: cd).',
          example: 'cd ..   # Go up one parent folder',
          keywords: ['pwd', 'cd', 'location', 'folder', 'navigate', 'directory'],
        },
        {
          id: 'ps-list',
          alternatives: [
            {
              "command": "ls -Force",
              "note": "alias (Windows only; on Linux ls runs the real ls)"
            },
            {
              "command": "dir -Force",
              "note": "alias"
            },
            {
              "command": "gci -Force",
              "note": "short alias"
            },
            {
              "command": "ls -Recurse -Filter *.log",
              "note": "search subfolders"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'List files and folders',
          command: 'Get-ChildItem -Force',
          explanation:
            'Shows everything inside the current folder, including hidden files (-Force). Add -Recurse to search subfolders too.',
          example: 'Get-ChildItem -Filter *.log -Recurse',
          keywords: ['ls', 'dir', 'list', 'files', 'hidden', 'recurse'],
        },
        {
          id: 'ps-new-item',
          alternatives: [
            {
              "command": "mkdir Reports",
              "note": "built-in function, also creates parent folders"
            },
            {
              "command": "md Reports",
              "note": "alias of mkdir"
            },
            {
              "command": "ni notes.txt",
              "note": "alias of New-Item (creates a file by default)"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Create a new folder or empty file',
          command:
            'New-Item -ItemType Directory -Name "Reports"\nNew-Item -ItemType File -Name "notes.txt"',
          explanation:
            'Creates either a folder (alias: mkdir) or a blank file with a clear, self-describing command.',
          keywords: ['mkdir', 'create', 'folder', 'file', 'new'],
        },
        {
          id: 'ps-copy-move',
          alternatives: [
            {
              "command": "cp source.txt backup.txt",
              "note": "alias of Copy-Item"
            },
            {
              "command": "copy source.txt backup.txt",
              "note": "alias"
            },
            {
              "command": "mv old.txt Archive\\new.txt",
              "note": "alias of Move-Item"
            },
            {
              "command": "Rename-Item old.txt new.txt",
              "note": "rename in place (alias: ren)"
            },
            {
              "command": "Copy-Item .\\src .\\backup -Recurse",
              "note": "copy a whole folder"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Copy or move/rename files',
          command:
            'Copy-Item source.txt backup.txt\nMove-Item old.txt Archive\\new.txt',
          explanation:
            'Duplicates files or folders (-Recurse for folders) or moves/renames them to a new path.',
          keywords: ['copy', 'move', 'rename', 'cp', 'mv'],
        },
        {
          id: 'ps-remove',
          alternatives: [
            {
              "command": "rm temp.txt",
              "note": "alias of Remove-Item"
            },
            {
              "command": "del temp.txt",
              "note": "alias"
            },
            {
              "command": "rm .\\build -Recurse -Force",
              "note": "alias, folder version"
            },
            {
              "command": "rd .\\build -Recurse",
              "note": "alias (rmdir also works)"
            }
          ],
          risk: 'destructive',
          level: 'beginner',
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
          alternatives: [
            {
              "command": "cat app.log",
              "note": "alias of Get-Content"
            },
            {
              "command": "type app.log",
              "note": "alias"
            },
            {
              "command": "gc app.log -Tail 25 -Wait",
              "note": "short alias"
            },
            {
              "command": "Get-Content app.log -TotalCount 10",
              "note": "first 10 lines (like head)"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'Read a text file or watch live logs',
          command: 'Get-Content app.log -Tail 25 -Wait',
          explanation:
            'Prints the contents of a file (alias: cat). Adding -Tail 25 -Wait shows the last 25 lines and updates live as new lines arrive.',
          example: 'Get-Content config.json',
          keywords: ['read', 'cat', 'tail', 'log', 'view', 'content'],
        },
        {
          id: 'ps-select-string',
          alternatives: [
            {
              "command": "sls ERROR *.log",
              "note": "alias of Select-String"
            },
            {
              "command": "Get-ChildItem -Recurse -Filter *.py | Select-String TODO",
              "note": "search all subfolders (like grep -r)"
            },
            {
              "command": "Select-String -Path *.log -Pattern error -CaseSensitive",
              "note": "match case (default ignores case)"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'Search for text inside files',
          command: 'Select-String -Path "*.log" -Pattern "ERROR"',
          explanation:
            'Finds every line matching a word or pattern across one or more files—PowerShell’s equivalent of grep.',
          example: 'Get-ChildItem -Recurse *.py | Select-String "import pandas"',
          keywords: ['search', 'grep', 'find', 'pattern', 'text', 'string'],
        },
        {
          id: 'ps-out-file',
          alternatives: [
            {
              "command": "Get-Process > processes.txt",
              "note": "redirect operator, same as Out-File"
            },
            {
              "command": "Get-Process >> processes.txt",
              "note": "append instead of overwrite"
            },
            {
              "command": "Get-Process | Export-Csv processes.csv",
              "note": "PowerShell 7 drops type info by default"
            },
            {
              "command": "Get-Process | ConvertTo-Json | Set-Content p.json",
              "note": "save as JSON"
            }
          ],
          risk: 'changes',
          level: 'beginner',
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
          alternatives: [
            {
              "command": "Get-ChildItem | ? { $_.Length -gt 1MB }",
              "note": "? is an alias of Where-Object"
            },
            {
              "command": "Get-ChildItem | where Length -gt 1MB",
              "note": "short syntax, no braces (single condition)"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'Filter items matching a condition',
          command: 'Get-ChildItem | Where-Object { $_.Length -gt 1MB }',
          explanation:
            'Passes each item (represented by $_) through a rule and keeps only matches—here, files larger than 1 megabyte.',
          keywords: ['where', 'filter', 'pipe', 'pipeline', 'size', 'condition'],
        },
        {
          id: 'ps-select-sort',
          alternatives: [
            {
              "command": "Get-Process | sort CPU -Descending | select -First 5 Name, CPU",
              "note": "aliases: sort, select (sort is Windows only)"
            },
            {
              "command": "Get-Process | Format-Table Name, CPU -AutoSize",
              "note": "display only (ft); don't pipe it further"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'Pick columns and sort results',
          command:
            'Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name, CPU',
          explanation:
            'Sorts running programs by highest CPU usage and prints only the top 5 names and CPU totals.',
          keywords: ['sort', 'select', 'top', 'columns', 'table'],
        },
        {
          id: 'ps-foreach',
          alternatives: [
            {
              "command": "(Get-ChildItem *.txt) | % { Rename-Item $_ \"old_$($_.Name)\" }",
              "note": "% is an alias of ForEach-Object; the brackets list files first so renamed ones aren't picked up again"
            },
            {
              "command": "foreach ($f in Get-ChildItem *.txt) { $f.Name }",
              "note": "foreach loop statement (scripts)"
            },
            {
              "command": "Get-ChildItem *.txt | ForEach-Object Name",
              "note": "short syntax: just read one property"
            }
          ],
          risk: 'changes',
          level: 'next',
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
          alternatives: [
            {
              "command": "help Get-ChildItem -Examples",
              "note": "help pages one screen at a time"
            },
            {
              "command": "Get-ChildItem -?",
              "note": "quick usage"
            },
            {
              "command": "Get-Help Get-ChildItem -Online",
              "note": "opens the docs page"
            },
            {
              "command": "Update-Help",
              "note": "download full help once (5.1: run as admin)"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'Look up examples for any command',
          command: 'Get-Help Get-ChildItem -Examples',
          explanation:
            'Opens built-in documentation with practical real-world usage examples for any PowerShell command.',
          keywords: ['help', 'docs', 'manual', 'examples', 'learn'],
        },
        {
          id: 'ps-stop-process',
          alternatives: [
            {
              "command": "ps notepad",
              "note": "alias of Get-Process (Windows only)"
            },
            {
              "command": "kill -Name notepad",
              "note": "alias of Stop-Process"
            },
            {
              "command": "Stop-Process -Id 1234",
              "note": "stop by process ID"
            },
            {
              "command": "taskkill /IM notepad.exe /F",
              "note": "classic Windows tool, works in CMD too"
            }
          ],
          risk: 'destructive',
          level: 'beginner',
          title: 'Find and stop a frozen program',
          command: 'Get-Process -Name "notepad"\nStop-Process -Name "notepad"',
          explanation:
            'Lists matching running applications by name or ID, and cleanly terminates a stuck process.',
          keywords: ['process', 'kill', 'stop', 'task', 'running'],
        },
        {
          id: 'ps-service',
          alternatives: [
            {
              "command": "gsv Spooler",
              "note": "alias of Get-Service"
            },
            {
              "command": "Get-Service | Where-Object Status -eq Running",
              "note": "list running services"
            },
            {
              "command": "Stop-Service Spooler; Start-Service Spooler",
              "note": "same as Restart-Service"
            }
          ],
          risk: 'changes',
          level: 'next',
          title: 'Check or restart a Windows service',
          command:
            'Get-Service -Name "Spooler"\nRestart-Service -Name "Spooler"',
          explanation:
            'Inspects whether a background Windows service is Running or Stopped and restarts it (run PowerShell as Admin to restart).',
          keywords: ['service', 'restart', 'windows', 'background', 'admin'],
        },
        {
          id: 'ps-env',
          alternatives: [
            {
              "command": "Get-ChildItem Env:",
              "note": "list all environment variables (alias: ls env:)"
            },
            {
              "command": "$env:PATH -split ';'",
              "note": "PATH one folder per line"
            },
            {
              "command": "[Environment]::SetEnvironmentVariable('API_MODE','staging','User')",
              "note": "permanent for your user (new windows only)"
            }
          ],
          risk: 'changes',
          level: 'beginner',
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
          alternatives: [
            {
              "command": "tnc github.com -Port 443",
              "note": "alias (Windows only)"
            },
            {
              "command": "Test-Connection github.com -Count 2",
              "note": "ping only"
            },
            {
              "command": "ping github.com",
              "note": "classic ping"
            }
          ],
          risk: 'safe',
          level: 'next',
          title: 'Test if a website or port is reachable',
          command: 'Test-NetConnection github.com -Port 443',
          explanation:
            'Checks DNS, ping, and whether a specific network port is open—much more informative than plain ping.',
          keywords: ['network', 'ping', 'port', 'connection', 'test', 'debug'],
        },
        {
          id: 'ps-invoke-rest',
          alternatives: [
            {
              "command": "irm https://api.github.com/zen",
              "note": "alias of Invoke-RestMethod"
            },
            {
              "command": "Invoke-WebRequest https://example.com -OutFile page.html",
              "note": "download a file (alias: iwr)"
            },
            {
              "command": "curl.exe -s https://api.github.com/zen",
              "note": "real curl; in Windows PowerShell 5.1 plain 'curl' is Invoke-WebRequest"
            }
          ],
          risk: 'safe',
          level: 'next',
          title: 'Call a web API and auto-parse JSON',
          command: 'Invoke-RestMethod -Uri "https://api.github.com/zen"',
          explanation:
            'Sends an HTTP request to an API and automatically converts JSON responses into usable PowerShell objects.',
          keywords: ['api', 'http', 'rest', 'json', 'curl', 'web'],
        },
        {
          id: 'ps-execution-policy',
          alternatives: [
            {
              "command": "Get-ExecutionPolicy -List",
              "note": "see current policy per scope"
            },
            {
              "command": "Unblock-File .\\script.ps1",
              "note": "allow one downloaded script you trust"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Allow local scripts to run for your user',
          command:
            'Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned',
          explanation:
            'Unblocks running your own local .ps1 scripts while still requiring internet-downloaded scripts to be signed.',
          keywords: ['script', 'policy', 'ps1', 'permission', 'remotesigned'],
        },
      ],
    },
    {
      "id": "ps-discover",
      "title": "Discover & Understand Commands",
      "purpose": "Find the right command, see what an alias really runs, and inspect the objects PowerShell passes along a pipeline.",
      "entries": [
        {
          "id": "ps-get-command",
          "title": "Find a command by name or keyword",
          "command": "Get-Command *service*\nGet-Command -Verb Get -Noun *Item*",
          "explanation": "Lists every command whose name matches. PowerShell names follow Verb-Noun, so search by the noun you care about.",
          "example": "Get-Command python   # Where is python.exe coming from?",
          "alternatives": [
            {
              "command": "gcm *service*",
              "note": "alias of Get-Command"
            },
            {
              "command": "where.exe python",
              "note": "classic Windows lookup of a program on PATH"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "find",
            "command",
            "which",
            "where",
            "gcm",
            "discover"
          ]
        },
        {
          "id": "ps-get-alias",
          "title": "See what an alias stands for",
          "command": "Get-Alias ls\nGet-Alias -Definition Get-ChildItem",
          "explanation": "Shows the full command behind a short name, or every alias for one command. Use it to turn the short form you typed into the full form for a script.",
          "alternatives": [
            {
              "command": "gal ls",
              "note": "alias of Get-Alias"
            },
            {
              "command": "Get-Alias",
              "note": "list every alias"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "alias",
            "short",
            "shortcut",
            "gal"
          ]
        },
        {
          "id": "ps-get-member",
          "title": "See an object's properties and methods",
          "command": "Get-Process | Get-Member\nGet-Item notes.txt | Get-Member -MemberType Property",
          "explanation": "PowerShell passes objects, not text. Get-Member lists the fields you can filter, sort or select on, like Length, LastWriteTime or CPU.",
          "alternatives": [
            {
              "command": "Get-Process | gm",
              "note": "alias of Get-Member"
            },
            {
              "command": "Get-Item notes.txt | Format-List *",
              "note": "show every property with its value"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "object",
            "property",
            "member",
            "gm",
            "fields"
          ]
        },
        {
          "id": "ps-version",
          "title": "Check your PowerShell version",
          "command": "$PSVersionTable.PSVersion",
          "explanation": "Major 5 = Windows PowerShell 5.1 (built into Windows). Major 7 = PowerShell 7 (pwsh, cross-platform). Some features, like && and cd -, need 7.",
          "alternatives": [
            {
              "command": "pwsh",
              "note": "start PowerShell 7 if installed"
            },
            {
              "command": "winget install Microsoft.PowerShell",
              "note": "install PowerShell 7"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "version",
            "pwsh",
            "5.1",
            "7",
            "psversiontable"
          ]
        },
        {
          "id": "ps-history",
          "title": "Reuse earlier commands",
          "command": "Get-History\nInvoke-History 12",
          "explanation": "Lists what you ran in this window and re-runs entry 12. Ctrl+R searches older history, Tab completes names and paths, Up arrow walks back.",
          "alternatives": [
            {
              "command": "h",
              "note": "alias of Get-History"
            },
            {
              "command": "r 12",
              "note": "alias of Invoke-History"
            },
            {
              "command": "Get-Content (Get-PSReadLineOption).HistorySavePath",
              "note": "history saved across all sessions"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "history",
            "ctrl+r",
            "tab",
            "previous",
            "recall"
          ]
        }
      ]
    },
    {
      "id": "ps-scripting",
      "title": "Scripting Basics",
      "purpose": "Run scripts and programs, check whether something exists, handle errors, and work with JSON.",
      "entries": [
        {
          "id": "ps-run-script",
          "title": "Run a script or a program with spaces in its path",
          "command": ".\\build.ps1\n& \"C:\\Program Files\\Git\\bin\\git.exe\" --version",
          "explanation": "Scripts in the current folder need .\\ in front. The & call operator runs a quoted path, which PowerShell would otherwise treat as plain text.",
          "alternatives": [
            {
              "command": "pwsh -File .\\build.ps1",
              "note": "run in a fresh PowerShell 7 process"
            },
            {
              "command": "powershell -ExecutionPolicy Bypass -File .\\build.ps1",
              "note": "one-off run of a script you trust, policy unchanged"
            }
          ],
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "run",
            "script",
            "ps1",
            "call operator",
            "&",
            "exe"
          ]
        },
        {
          "id": "ps-test-path",
          "title": "Check if a file or folder exists",
          "command": "Test-Path .\\config.json\nif (-not (Test-Path .\\logs)) { New-Item -ItemType Directory logs }",
          "explanation": "Returns True or False. Common at the top of scripts to create a missing folder or stop early.",
          "alternatives": [
            {
              "command": "Test-Path .\\logs -PathType Container",
              "note": "true only if it is a folder"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "exists",
            "test-path",
            "check",
            "file",
            "folder",
            "if"
          ]
        },
        {
          "id": "ps-errors",
          "title": "Stop on errors and catch them",
          "command": "try {\n    Get-Content missing.txt -ErrorAction Stop\n} catch {\n    Write-Warning \"Failed: $($_.Exception.Message)\"\n}",
          "explanation": "Many errors don't stop a script by default. -ErrorAction Stop turns them into real errors that try/catch can handle.",
          "example": "$ErrorActionPreference = 'Stop'   # top of a script: every error stops it",
          "alternatives": [
            {
              "command": "Get-Content missing.txt -ea Stop",
              "note": "short parameter alias"
            },
            {
              "command": "$LASTEXITCODE",
              "note": "exit code of the last external program (git, python); 0 = success"
            },
            {
              "command": "$?",
              "note": "True if the last command succeeded"
            }
          ],
          "risk": "safe",
          "level": "next",
          "keywords": [
            "error",
            "try",
            "catch",
            "erroraction",
            "exit code",
            "lastexitcode"
          ]
        },
        {
          "id": "ps-json",
          "title": "Read and write JSON files",
          "command": "$cfg = Get-Content config.json -Raw | ConvertFrom-Json\n$cfg.port = 8080\n$cfg | ConvertTo-Json -Depth 5 | Set-Content config.json",
          "explanation": "Turns JSON into an object you can edit with dot notation, then writes it back. -Raw reads the file as one string; -Depth stops nested data being cut off.",
          "alternatives": [
            {
              "command": "Get-Content config.json -Raw | ConvertFrom-Json -AsHashtable",
              "note": "PowerShell 6+: a hashtable instead of an object"
            }
          ],
          "risk": "changes",
          "level": "next",
          "keywords": [
            "json",
            "convertfrom-json",
            "convertto-json",
            "config",
            "parse"
          ]
        },
        {
          "id": "ps-chain",
          "title": "Run the next command only if the first worked",
          "command": "npm test && git push",
          "explanation": "PowerShell 7+ supports && (run if success) and || (run if failure), same as Bash.",
          "alternatives": [
            {
              "command": "npm test; if ($?) { git push }",
              "note": "Windows PowerShell 5.1 version"
            },
            {
              "command": "npm test; git push",
              "note": "; runs both regardless"
            }
          ],
          "risk": "changes",
          "level": "next",
          "keywords": [
            "and",
            "&&",
            "||",
            "chain",
            "pipeline chain",
            "semicolon"
          ]
        },
        {
          "id": "ps-profile",
          "title": "Save your own aliases and settings",
          "command": "notepad $PROFILE\nSet-Alias -Name g -Value git",
          "explanation": "$PROFILE is a script that runs every time PowerShell starts. Put Set-Alias lines and functions there so they survive restarts.",
          "caution": "If the file doesn't exist yet, create it first: New-Item -ItemType File -Path $PROFILE -Force",
          "alternatives": [
            {
              "command": "code $PROFILE",
              "note": "open in VS Code"
            },
            {
              "command": "function gs { git status }",
              "note": "a function, for shortcuts with arguments"
            }
          ],
          "risk": "changes",
          "level": "next",
          "keywords": [
            "profile",
            "alias",
            "set-alias",
            "startup",
            "customise"
          ]
        }
      ]
    },
    {
      "id": "ps-apps-ports",
      "title": "Apps, Ports & Windows Tools",
      "purpose": "Install software, open things the GUI way, and find what is holding a network port.",
      "entries": [
        {
          "id": "ps-open",
          "title": "Open a folder, file or URL in its default app",
          "command": "Invoke-Item .\nInvoke-Item report.pdf",
          "explanation": "Opens the current folder in File Explorer, or a file in whatever app Windows uses for it.",
          "alternatives": [
            {
              "command": "ii .",
              "note": "alias of Invoke-Item"
            },
            {
              "command": "explorer .",
              "note": "File Explorer directly"
            },
            {
              "command": "Start-Process https://github.com",
              "note": "open a URL (alias: start)"
            },
            {
              "command": "code .",
              "note": "open the folder in VS Code"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "open",
            "explorer",
            "invoke-item",
            "ii",
            "start"
          ]
        },
        {
          "id": "ps-winget",
          "title": "Install software from the terminal",
          "command": "winget search python\nwinget install Python.Python.3.12",
          "explanation": "winget is Windows' package manager. Search for the exact ID, then install. winget upgrade --all updates everything it knows.",
          "alternatives": [
            {
              "command": "winget upgrade --all",
              "note": "update all installed apps"
            },
            {
              "command": "winget list",
              "note": "what's installed"
            }
          ],
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "install",
            "winget",
            "package",
            "software",
            "upgrade"
          ]
        },
        {
          "id": "ps-port",
          "title": "Find what is using a port",
          "command": "Get-NetTCPConnection -LocalPort 8000 -State Listen | Select-Object LocalPort, State, OwningProcess\nGet-Process -Id 1234",
          "explanation": "Shows which process ID is listening on port 8000, then names it. Useful when a dev server says 'address already in use'.",
          "alternatives": [
            {
              "command": "netstat -ano | findstr :8000",
              "note": "classic tool, works in CMD too"
            }
          ],
          "risk": "safe",
          "level": "next",
          "keywords": [
            "port",
            "8000",
            "in use",
            "listening",
            "netstat",
            "process"
          ]
        }
      ]
    },
    {
      "id": "ps-recipes",
      "kind": "recipes",
      "title": "get common Windows jobs done",
      "purpose": "Short step-by-step jobs that combine the commands above.",
      "entries": [
        {
          "id": "ps-recipe-free-port",
          "title": "Free up a port held by a stuck dev server",
          "command": "# Find the process ID listening on port 3000\nGet-NetTCPConnection -LocalPort 3000 -State Listen | Select-Object OwningProcess\n# Check what it is before stopping it\nGet-Process -Id 1234\n# Stop it\nStop-Process -Id 1234",
          "explanation": "Replace 1234 with the OwningProcess number from step 1.",
          "risk": "destructive",
          "level": "beginner",
          "keywords": [
            "port",
            "kill",
            "stuck",
            "server",
            "recipe"
          ]
        },
        {
          "id": "ps-recipe-big-files",
          "title": "Find the 10 biggest files in a folder",
          "command": "Get-ChildItem -Recurse -File | Sort-Object Length -Descending | Select-Object -First 10 FullName, @{n='MB';e={[math]::Round($_.Length/1MB,1)}}",
          "explanation": "Walks every subfolder, sorts by size and shows the top 10 in MB.",
          "risk": "safe",
          "level": "next",
          "keywords": [
            "disk",
            "size",
            "big files",
            "space",
            "recipe"
          ]
        },
        {
          "id": "ps-recipe-bulk-rename",
          "title": "Bulk-rename files safely",
          "command": "# Preview first\nGet-ChildItem *.jpeg | Rename-Item -NewName { $_.Name -replace '\\.jpeg$', '.jpg' } -WhatIf\n# Run it for real\nGet-ChildItem *.jpeg | Rename-Item -NewName { $_.Name -replace '\\.jpeg$', '.jpg' }",
          "explanation": "-WhatIf prints what would happen without changing anything. Remove it once the preview looks right.",
          "risk": "changes",
          "level": "next",
          "keywords": [
            "rename",
            "bulk",
            "extension",
            "whatif",
            "recipe"
          ]
        }
      ]
    },
  ],
};
