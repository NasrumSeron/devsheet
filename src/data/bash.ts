import { CheatsheetTopic } from '../types/cheatsheet';

export const bashTopic: CheatsheetTopic = {
  id: 'bash',
  title: 'Linux Bash',
  shortTitle: 'Linux Bash',
  categoryLabel: 'Unix & macOS Command Line',
  group: 'core',
  summary:
    'The standard text-based command shell used across Linux servers, Docker containers, cloud VMs, and macOS terminals. Built around small, fast commands that combine cleanly with pipes.',
  whenToUse:
    'Use Bash whenever you connect to a Linux server, work inside WSL/macOS Terminal, deploy cloud apps, inspect server logs, or write quick automation scripts.',
  everydayAnalogy:
    'Bash is like a set of Swiss-army pocket tools—each tiny command (ls, grep, sort, head) does one simple job, and the pipe (|) snaps them together into a custom assembly line.',
  sections: [
    {
      id: 'bash-nav',
      title: 'Navigation & File Operations',
      purpose:
        'Move across directories, inspect hidden files, and create, copy, move, or remove files.',
      entries: [
        {
          id: 'bash-pwd-cd',
          alternatives: [
            {
              "command": "cd",
              "note": "on its own: go home"
            },
            {
              "command": "cd -",
              "note": "back to the previous folder"
            },
            {
              "command": "cd ..",
              "note": "up one folder"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'Check current path & switch folders',
          command: 'pwd\ncd /var/log\ncd ~',
          explanation:
            'pwd prints your current directory; cd moves into another path, and "~" is a shortcut for your home folder.',
          example: 'cd -   # Jump back to the previous folder',
          keywords: ['pwd', 'cd', 'home', 'directory', 'navigate', 'path'],
        },
        {
          id: 'bash-ls',
          alternatives: [
            {
              "command": "ls -l -a -h",
              "note": "same flags written separately"
            },
            {
              "command": "ll",
              "note": "alias in Ubuntu's default ~/.bashrc for ls -alF"
            },
            {
              "command": "ls -lt",
              "note": "newest first"
            },
            {
              "command": "tree -L 2",
              "note": "folder tree, 2 levels (if installed)"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'List files with details and sizes',
          command: 'ls -lah',
          explanation:
            'Lists files in long detail (-l), includes hidden dot-files (-a), and shows human-readable sizes like KB/MB (-h).',
          keywords: ['ls', 'list', 'files', 'hidden', 'size'],
        },
        {
          id: 'bash-mkdir-touch',
          alternatives: [
            {
              "command": "mkdir --parents project/src/utils",
              "note": "long form of -p (Linux/GNU only)"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Create folders or an empty file',
          command: 'mkdir -p project/src/utils\ntouch README.md',
          explanation:
            'mkdir -p creates nested folders in one step without failing if parents already exist; touch creates an empty file.',
          keywords: ['mkdir', 'touch', 'create', 'folder', 'file'],
        },
        {
          id: 'bash-cp-mv',
          alternatives: [
            {
              "command": "cp --recursive folder_a/ folder_b/",
              "note": "long form of -r (Linux/GNU only)"
            },
            {
              "command": "mv -i old.txt new.txt",
              "note": "ask before overwriting"
            },
            {
              "command": "rsync -a folder_a/ folder_b/",
              "note": "copy that can resume and only sends changes"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Copy, move, or rename files',
          command: 'cp -r folder_a/ folder_b/\nmv old_name.txt new_name.txt',
          explanation:
            'cp copies files (add -r to copy folders recursively); mv moves items to a new location or renames them in place.',
          keywords: ['cp', 'mv', 'copy', 'move', 'rename'],
        },
        {
          id: 'bash-rm',
          alternatives: [
            {
              "command": "rm --recursive --force build_temp/",
              "note": "long form of -rf (Linux/GNU only)"
            },
            {
              "command": "rm -ri build_temp/",
              "note": "ask before each delete"
            },
            {
              "command": "rmdir empty_folder",
              "note": "only removes empty folders"
            }
          ],
          risk: 'destructive',
          level: 'beginner',
          title: 'Delete files or folders',
          command: 'rm file.txt\nrm -rf build_temp/',
          explanation:
            'Deletes a single file, or recursively force-deletes a folder and everything inside it (-rf).',
          caution:
            'Permanent deletion with no Trash/Recycle Bin. Double-check the folder path carefully before running rm -rf.',
          keywords: ['rm', 'delete', 'remove', 'destructive', 'folder'],
        },
      ],
    },
    {
      id: 'bash-text',
      title: 'Viewing & Searching Text',
      purpose:
        'Inspect configuration files, follow live server logs, and locate text or filenames anywhere on disk.',
      entries: [
        {
          id: 'bash-cat-head-tail',
          alternatives: [
            {
              "command": "less app.log",
              "note": "scroll a big file (q quits, / searches)"
            },
            {
              "command": "cat file.txt",
              "note": "print the whole file"
            },
            {
              "command": "tail -F app.log",
              "note": "keeps following after log rotation"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'Read files or follow live log output',
          command: 'head -n 20 data.csv\ntail -f /var/log/syslog',
          explanation:
            'head shows the top lines of a file; tail -f follows the bottom of a file in real time as new log lines are written (Ctrl+C to exit).',
          example: 'cat notes.txt   # Print an entire short file',
          keywords: ['cat', 'head', 'tail', 'log', 'read', 'follow'],
        },
        {
          id: 'bash-grep',
          alternatives: [
            {
              "command": "grep --recursive --line-number \"TODO\" ./src",
              "note": "long form of -rn"
            },
            {
              "command": "grep -rni \"todo\" ./src",
              "note": "-i ignores case"
            },
            {
              "command": "rg TODO src",
              "note": "ripgrep: faster, skips .gitignore files (if installed)"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'Search text across folders',
          command: 'grep -rn "TODO" ./src',
          explanation:
            'Recursively (-r) searches every file in ./src for "TODO" and prints the filename plus line number (-n). Add -i to ignore case.',
          example: 'grep -rni "timeout" ./logs',
          keywords: ['grep', 'search', 'find', 'text', 'lines', 'pattern'],
        },
        {
          id: 'bash-find',
          alternatives: [
            {
              "command": "find . -name \"*.py\" -size +1M",
              "note": "only files over 1 MB"
            },
            {
              "command": "fd -e py",
              "note": "fd: simpler syntax (if installed)"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'Locate files by name or size',
          command: 'find . -name "*.py" -type f',
          explanation:
            'Walks through the current folder and all subfolders to list every file (-type f) ending in .py.',
          example: 'find /var/log -size +50M',
          keywords: ['find', 'locate', 'search', 'filename', 'files'],
        },
        {
          id: 'bash-wc',
          alternatives: [
            {
              "command": "wc -w notes.txt",
              "note": "count words"
            },
            {
              "command": "ls | wc -l",
              "note": "count files in a folder"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'Count lines, words, or characters',
          command: 'wc -l data.csv',
          explanation:
            'Quickly counts the number of lines (-l) in a file or piped output—handy for checking dataset row counts.',
          keywords: ['wc', 'count', 'lines', 'rows', 'words'],
        },
      ],
    },
    {
      id: 'bash-permissions',
      title: 'Permissions & Admin Access',
      purpose:
        'Control who can read, edit, or execute scripts and run privileged system commands safely.',
      entries: [
        {
          id: 'bash-chmod',
          alternatives: [
            {
              "command": "chmod 755 deploy.sh",
              "note": "number form: owner rwx, others r-x"
            },
            {
              "command": "chmod u+x deploy.sh",
              "note": "letter form: add execute for owner only"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Make a script executable or set permissions',
          command: 'chmod +x deploy.sh\nchmod 600 ~/.ssh/id_ed25519',
          explanation:
            '+x lets you run a shell script with ./deploy.sh. Numeric mode 600 restricts a sensitive key file so only you can read/write it.',
          keywords: ['chmod', 'permissions', 'executable', 'script', 'ssh'],
        },
        {
          id: 'bash-chown',
          alternatives: [
            {
              "command": "sudo chown -R \"$(whoami)\" ./app",
              "note": "owner only, keep group"
            }
          ],
          risk: 'changes',
          level: 'next',
          title: 'Change file owner and group',
          command: 'sudo chown -R $USER:$USER ./app',
          explanation:
            'Transfers ownership of a folder and its contents (-R) to your current user account.',
          keywords: ['chown', 'owner', 'group', 'permissions'],
        },
        {
          id: 'bash-sudo',
          alternatives: [
            {
              "command": "sudo !!",
              "note": "re-run the last command with sudo"
            },
            {
              "command": "sudo -i",
              "note": "full root shell (exit to leave; use sparingly)"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Run a single command as administrator',
          command: 'sudo apt update && sudo apt upgrade -y',
          explanation:
            'Temporarily elevates privileges for system tasks like installing packages. The "&&" runs the second command only if the first succeeds.',
          keywords: ['sudo', 'admin', 'root', 'apt', 'install', 'update'],
        },
      ],
    },
    {
      id: 'bash-system',
      title: 'Processes & Disk Usage',
      purpose:
        'See why a machine is slow, stop runaway tasks, and find out which folders are filling up your drive.',
      entries: [
        {
          id: 'bash-ps-kill',
          alternatives: [
            {
              "command": "pgrep -a python",
              "note": "find by name, shows PID + command (Linux; macOS: pgrep -lf python)"
            },
            {
              "command": "pkill -f myscript.py",
              "note": "stop by name"
            },
            {
              "command": "kill -9 <PID>",
              "note": "force kill, last resort (no cleanup)"
            }
          ],
          risk: 'destructive',
          level: 'beginner',
          title: 'Find a running process and stop it',
          command: 'ps aux | grep python\nkill -15 <PID>',
          explanation:
            'Lists running programs filtered by name, then asks a process ID (PID) to exit gracefully (-15). Use kill -9 only if it refuses to stop.',
          keywords: ['ps', 'kill', 'process', 'pid', 'stop', 'running'],
        },
        {
          id: 'bash-df-du',
          alternatives: [
            {
              "command": "du -sh * | sort -h",
              "note": "folder sizes, biggest last"
            },
            {
              "command": "ncdu",
              "note": "interactive size browser (if installed)"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'Check free disk space & folder sizes',
          command: 'df -h\ndu -sh *',
          explanation:
            'df -h shows remaining free space on mounted drives; du -sh * totals the size of each file and folder right here.',
          keywords: ['disk', 'space', 'storage', 'df', 'du', 'size'],
        },
        {
          id: 'bash-top',
          alternatives: [
            {
              "command": "htop",
              "note": "friendlier, colour, mouse (if installed)"
            },
            {
              "command": "free -h",
              "note": "memory only"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'Live CPU and memory monitor',
          command: 'top',
          explanation:
            'Opens an interactive real-time dashboard of CPU, RAM, and active processes (press q to quit; try htop if installed).',
          keywords: ['top', 'htop', 'cpu', 'memory', 'monitor', 'performance'],
        },
      ],
    },
    {
      id: 'bash-network-pipes',
      title: 'Networking, Pipes & Archives',
      purpose:
        'Chain output between commands, test web endpoints, connect to remote servers, and zip/unzip folders.',
      entries: [
        {
          id: 'bash-pipes-redirect',
          alternatives: [
            {
              "command": "grep \"404\" access.log > errors.txt",
              "note": "no need for cat: grep reads files"
            },
            {
              "command": "command 2>&1 | tee run.log",
              "note": "show output AND save it, errors included"
            },
            {
              "command": "command &> all.log",
              "note": "stdout + errors to one file"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Pipe output or save it to a file',
          command:
            'cat access.log | grep "404" > errors.txt\necho "Done" >> run.log',
          explanation:
            '"|" sends one command’s output into the next; ">" overwrites a file with the output; ">>" appends to the end of a file.',
          keywords: ['pipe', 'redirect', 'output', 'append', 'overwrite'],
        },
        {
          id: 'bash-curl',
          alternatives: [
            {
              "command": "wget https://example.com/file.zip",
              "note": "simple download"
            },
            {
              "command": "curl -LO https://example.com/file.zip",
              "note": "download, follow redirects, keep file name"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'Fetch a URL or test a REST API',
          command:
            'curl -s https://api.github.com/zen\ncurl -I https://example.com',
          explanation:
            'Downloads web data or checks response headers (-I) directly from the terminal without opening a browser.',
          keywords: ['curl', 'http', 'api', 'download', 'headers', 'web'],
        },
        {
          id: 'bash-ssh',
          alternatives: [
            {
              "command": "ssh -p 2222 user@host",
              "note": "non-default port"
            },
            {
              "command": "ssh -i ~/.ssh/id_ed25519 user@host",
              "note": "pick a key"
            },
            {
              "command": "ssh myserver",
              "note": "after adding a Host entry in ~/.ssh/config"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'Connect securely to a remote server',
          command: 'ssh user@server-ip-or-domain',
          explanation:
            'Opens an encrypted remote terminal session on another Linux computer or cloud virtual machine.',
          example: 'scp file.txt user@server:/tmp/   # Copy a file over SSH',
          keywords: ['ssh', 'scp', 'remote', 'server', 'connect'],
        },
        {
          id: 'bash-tar',
          alternatives: [
            {
              "command": "tar -czf archive.tar.gz ./my-folder",
              "note": "same without -v (quiet)"
            },
            {
              "command": "tar -tzf archive.tar.gz",
              "note": "list contents without extracting"
            },
            {
              "command": "zip -r archive.zip my-folder",
              "note": "zip format for Windows users"
            },
            {
              "command": "unzip archive.zip -d restored/",
              "note": "extract a zip into a new folder"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Compress or extract a .tar.gz archive',
          command:
            'tar -czvf archive.tar.gz ./my-folder\ntar -xzvf archive.tar.gz',
          explanation:
            'Packs a folder into a compressed .tar.gz file (-c create, -z gzip) or unpacks it (-x extract).',
          keywords: ['tar', 'zip', 'gzip', 'compress', 'extract', 'archive'],
        },
      ],
    },
    {
      "id": "bash-essentials",
      "title": "Shell Essentials",
      "purpose": "Help pages, keyboard shortcuts, variables, aliases and chaining commands: the habits that make the terminal fast.",
      "entries": [
        {
          "id": "bash-help",
          "title": "Get help for any command",
          "command": "man grep\ngrep --help",
          "explanation": "man opens the full manual (q quits, / searches). --help prints a short summary.",
          "alternatives": [
            {
              "command": "tldr grep",
              "note": "short practical examples (if installed)"
            },
            {
              "command": "type ll",
              "note": "is it an alias, a function or a program?"
            },
            {
              "command": "which python3",
              "note": "path of the program that will run"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "help",
            "man",
            "manual",
            "which",
            "type",
            "tldr"
          ]
        },
        {
          "id": "bash-shortcuts",
          "title": "Keyboard shortcuts that save hours",
          "command": "Tab        # complete names and paths\nCtrl+R     # search earlier commands\nCtrl+C     # stop the running command\nCtrl+L     # clear the screen\nCtrl+A / Ctrl+E   # jump to start / end of line\n!!         # repeat the last command",
          "explanation": "Tab twice lists all options. Ctrl+R then keep pressing Ctrl+R cycles older matches.",
          "alternatives": [
            {
              "command": "history | grep docker",
              "note": "search history by text"
            },
            {
              "command": "!42",
              "note": "re-run history entry 42"
            },
            {
              "command": "clear",
              "note": "same as Ctrl+L"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "shortcut",
            "ctrl+r",
            "tab",
            "history",
            "keyboard",
            "!!"
          ]
        },
        {
          "id": "bash-env",
          "title": "Set and read environment variables",
          "command": "export API_MODE=staging\necho \"$API_MODE\"",
          "explanation": "export makes the variable visible to programs you start from this shell. It lasts until you close the terminal.",
          "example": "API_MODE=test python app.py   # only for this one command",
          "alternatives": [
            {
              "command": "env | grep API",
              "note": "list variables"
            },
            {
              "command": "echo 'export API_MODE=staging' >> ~/.bashrc",
              "note": "make it permanent for new shells"
            },
            {
              "command": "unset API_MODE",
              "note": "remove it"
            }
          ],
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "export",
            "env",
            "variable",
            "environment",
            "path"
          ]
        },
        {
          "id": "bash-alias",
          "title": "Make your own shortcuts",
          "command": "alias gs='git status'\nsource ~/.bashrc",
          "explanation": "alias works until the terminal closes. Put the line in ~/.bashrc and run source ~/.bashrc (or open a new terminal) to keep it.",
          "alternatives": [
            {
              "command": ". ~/.bashrc",
              "note": "the dot is short for source"
            },
            {
              "command": "alias",
              "note": "list current aliases"
            },
            {
              "command": "unalias gs",
              "note": "remove one"
            }
          ],
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "alias",
            "bashrc",
            "source",
            "shortcut",
            "profile"
          ]
        },
        {
          "id": "bash-chain",
          "title": "Chain commands",
          "command": "npm test && git push\nmake build || echo \"Build failed\"",
          "explanation": "&& runs the next command only if the first succeeded. || runs it only if the first failed. ; runs both regardless.",
          "alternatives": [
            {
              "command": "cmd1; cmd2",
              "note": "run both, ignore failures"
            },
            {
              "command": "echo $?",
              "note": "exit code of the last command; 0 = success"
            }
          ],
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "chain",
            "&&",
            "||",
            "exit code",
            "semicolon"
          ]
        },
        {
          "id": "bash-symlink",
          "title": "Create a shortcut (symbolic link)",
          "command": "ln -s /volume1/data/projects ~/projects",
          "explanation": "Creates ~/projects pointing to the real folder. Deleting the link does not delete the target.",
          "alternatives": [
            {
              "command": "ls -l ~/projects",
              "note": "shows where a link points"
            },
            {
              "command": "readlink -f ~/projects",
              "note": "full real path"
            }
          ],
          "risk": "changes",
          "level": "next",
          "keywords": [
            "link",
            "symlink",
            "ln",
            "shortcut"
          ]
        }
      ]
    },
    {
      "id": "bash-text-tools",
      "title": "Text Power Tools",
      "purpose": "Edit, slice and batch-process text without opening an editor.",
      "entries": [
        {
          "id": "bash-sed",
          "title": "Find and replace inside a file",
          "command": "sed -i 's/old_name/new_name/g' config.ini",
          "explanation": "Replaces every old_name with new_name in place (GNU/Linux sed; on macOS write sed -i '' or use -i.bak, which works on both). Without -i it only prints the result, which is a safe preview.",
          "caution": "-i changes the file directly. Preview without -i first, or use -i.bak to keep a backup copy.",
          "alternatives": [
            {
              "command": "sed 's/old_name/new_name/g' config.ini",
              "note": "preview only"
            },
            {
              "command": "sed -i.bak 's/a/b/g' config.ini",
              "note": "edit and keep config.ini.bak"
            }
          ],
          "risk": "changes",
          "level": "next",
          "keywords": [
            "sed",
            "replace",
            "find",
            "edit",
            "substitute"
          ]
        },
        {
          "id": "bash-awk-cut",
          "title": "Pick columns from text output",
          "command": "awk '{print $1, $3}' data.txt\ncut -d',' -f2 data.csv",
          "explanation": "awk splits each line on spaces; $1 is column 1. cut is simpler for one delimiter like a comma.",
          "alternatives": [
            {
              "command": "sort data.txt | uniq -c | sort -rn",
              "note": "count repeated lines, most common first"
            }
          ],
          "risk": "safe",
          "level": "next",
          "keywords": [
            "awk",
            "cut",
            "column",
            "csv",
            "uniq",
            "sort"
          ]
        },
        {
          "id": "bash-xargs",
          "title": "Run a command on every result",
          "command": "find . -name \"*.log\" | xargs grep -l ERROR",
          "explanation": "xargs turns a list of lines into arguments for the next command.",
          "alternatives": [
            {
              "command": "find . -name \"*.log\" -exec grep -l ERROR {} +",
              "note": "find's built-in version, safe with spaces"
            },
            {
              "command": "for f in *.csv; do echo \"$f\"; done",
              "note": "plain loop"
            }
          ],
          "risk": "safe",
          "level": "next",
          "keywords": [
            "xargs",
            "exec",
            "loop",
            "for",
            "batch"
          ]
        }
      ]
    },
    {
      "id": "bash-remote-services",
      "title": "Remote Work, Jobs & Services",
      "purpose": "Copy files to servers, keep jobs running after you log out, and manage Linux services and ports.",
      "entries": [
        {
          "id": "bash-ssh-keygen",
          "title": "Create an SSH key and install it on a server",
          "command": "ssh-keygen -t ed25519 -C \"laptop\"\nssh-copy-id user@server",
          "explanation": "Makes a key pair in ~/.ssh and copies the public half to the server so you log in without a password.",
          "caution": "Never share or upload the private key (the file without .pub).",
          "alternatives": [
            {
              "command": "cat ~/.ssh/id_ed25519.pub",
              "note": "public key to paste into GitHub or a server"
            }
          ],
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "ssh",
            "key",
            "keygen",
            "ed25519",
            "passwordless"
          ]
        },
        {
          "id": "bash-scp-rsync",
          "title": "Copy files to or from a server",
          "command": "scp report.pdf user@server:~/docs/\nrsync -avz ./site/ user@server:/var/www/site/",
          "explanation": "scp copies once. rsync only sends what changed and can resume, so it is better for folders.",
          "caution": "With rsync, a trailing / on the source copies the folder's contents; without it, the folder itself.",
          "alternatives": [
            {
              "command": "scp user@server:~/logs/app.log .",
              "note": "download instead"
            },
            {
              "command": "rsync -avz --dry-run ./site/ user@server:/var/www/site/",
              "note": "preview first"
            }
          ],
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "scp",
            "rsync",
            "copy",
            "upload",
            "download",
            "server"
          ]
        },
        {
          "id": "bash-background",
          "title": "Keep a job running after you log out",
          "command": "nohup python train.py > train.log 2>&1 &\ntmux new -s train",
          "explanation": "nohup + & runs it in the background and survives logout. tmux gives you a terminal you can detach (Ctrl+B then D) and reattach later.",
          "alternatives": [
            {
              "command": "tmux attach -t train",
              "note": "reattach"
            },
            {
              "command": "jobs",
              "note": "list background jobs in this shell"
            },
            {
              "command": "fg",
              "note": "bring the last one to the front"
            }
          ],
          "risk": "safe",
          "level": "next",
          "keywords": [
            "background",
            "nohup",
            "tmux",
            "screen",
            "jobs",
            "logout"
          ]
        },
        {
          "id": "bash-systemctl",
          "title": "Manage a service and read its logs",
          "command": "systemctl status nginx\nsudo systemctl restart nginx\njournalctl -u nginx -f",
          "explanation": "status shows if it's running and the last log lines. journalctl -f follows the service's logs live.",
          "alternatives": [
            {
              "command": "sudo systemctl enable --now nginx",
              "note": "start now and on every boot"
            },
            {
              "command": "journalctl -u nginx --since \"1 hour ago\"",
              "note": "recent logs only"
            }
          ],
          "risk": "changes",
          "level": "next",
          "keywords": [
            "systemctl",
            "service",
            "journalctl",
            "logs",
            "restart",
            "daemon"
          ]
        },
        {
          "id": "bash-ports",
          "title": "See which ports are open and who owns them",
          "command": "sudo ss -tulpn\nsudo lsof -i :8000",
          "explanation": "ss lists listening ports; sudo is needed to see the program name for other users' processes. lsof shows exactly what holds port 8000.",
          "alternatives": [
            {
              "command": "netstat -tulpn",
              "note": "older tool, same idea"
            },
            {
              "command": "ip a",
              "note": "your IP addresses"
            },
            {
              "command": "ping -c 4 example.com",
              "note": "4 pings then stop"
            }
          ],
          "risk": "safe",
          "level": "next",
          "keywords": [
            "port",
            "ss",
            "lsof",
            "netstat",
            "network",
            "ip"
          ]
        },
        {
          "id": "bash-apt",
          "title": "Install and update software (Debian/Ubuntu)",
          "command": "sudo apt update\nsudo apt install -y htop",
          "explanation": "update refreshes the package list; install adds the program. Other distros use dnf (Fedora) or pacman (Arch).",
          "alternatives": [
            {
              "command": "apt search htop",
              "note": "find a package"
            },
            {
              "command": "sudo apt remove htop",
              "note": "uninstall"
            },
            {
              "command": "brew install htop",
              "note": "macOS with Homebrew"
            }
          ],
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "apt",
            "install",
            "package",
            "update",
            "brew"
          ]
        }
      ]
    },
    {
      "id": "bash-recipes",
      "kind": "recipes",
      "title": "get common Linux jobs done",
      "purpose": "Short step-by-step jobs that combine the commands above.",
      "entries": [
        {
          "id": "bash-recipe-free-port",
          "title": "Free a port held by a stuck process",
          "command": "# Who is on port 8000?\nsudo lsof -i :8000\n# Ask it to stop (replace 1234 with the PID)\nkill 1234\n# Still there after a few seconds? Force it\nkill -9 1234",
          "explanation": "kill sends a polite stop signal so the program can clean up; -9 cannot be ignored.",
          "risk": "destructive",
          "level": "beginner",
          "keywords": [
            "port",
            "kill",
            "stuck",
            "recipe"
          ]
        },
        {
          "id": "bash-recipe-disk-full",
          "title": "Find what is filling the disk",
          "command": "# Which drive is full?\ndf -h\n# Biggest folders here, largest last\ndu -sh ./* 2>/dev/null | sort -h\n# Biggest files anywhere below\nfind . -type f -size +500M",
          "explanation": "Work down from the fullest folder, repeating step 2 inside it.",
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "disk",
            "full",
            "space",
            "du",
            "recipe"
          ]
        },
        {
          "id": "bash-recipe-script",
          "title": "Write and run your first script",
          "command": "# Create the file with a shebang line\nprintf '#!/usr/bin/env bash\\nset -euo pipefail\\necho \"Hello $USER\"\\n' > hello.sh\n# Make it executable\nchmod +x hello.sh\n# Run it\n./hello.sh",
          "explanation": "set -euo pipefail stops the script at the first error or unset variable, which prevents silent damage.",
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "script",
            "shebang",
            "chmod",
            "bash",
            "recipe"
          ]
        }
      ]
    },
  ],
};
