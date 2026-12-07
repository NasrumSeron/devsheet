import { ShellCompareRow } from '../types/cheatsheet';

export const SHELL_COMPARE_ROWS: ShellCompareRow[] = [
  {
    "task": "Show current folder",
    "powershell": "Get-Location",
    "bash": "pwd",
    "cmd": "cd"
  },
  {
    "task": "Change folder",
    "powershell": "Set-Location C:\\Projects",
    "bash": "cd ~/projects",
    "cmd": "cd /d D:\\Projects"
  },
  {
    "task": "Go up one folder",
    "powershell": "cd ..",
    "bash": "cd ..",
    "cmd": "cd .."
  },
  {
    "task": "List files (incl. hidden)",
    "powershell": "Get-ChildItem -Force",
    "bash": "ls -la",
    "cmd": "dir /a"
  },
  {
    "task": "Find files by name in subfolders",
    "powershell": "Get-ChildItem -Recurse -Filter *.py",
    "bash": "find . -name \"*.py\"",
    "cmd": "dir /s /b *.py"
  },
  {
    "task": "Make a folder (with parents)",
    "powershell": "New-Item -ItemType Directory -Path a\\b -Force",
    "bash": "mkdir -p a/b",
    "cmd": "mkdir a\\b"
  },
  {
    "task": "Create an empty file",
    "powershell": "New-Item notes.txt",
    "bash": "touch notes.txt",
    "cmd": "type nul >> notes.txt"
  },
  {
    "task": "Copy a file",
    "powershell": "Copy-Item a.txt b.txt",
    "bash": "cp a.txt b.txt",
    "cmd": "copy a.txt b.txt"
  },
  {
    "task": "Copy a folder (dest doesn't exist yet)",
    "powershell": "Copy-Item src dest -Recurse",
    "bash": "cp -r src dest",
    "cmd": "robocopy src dest /e"
  },
  {
    "task": "Rename a file",
    "powershell": "Rename-Item a.txt b.txt",
    "bash": "mv a.txt b.txt",
    "cmd": "ren a.txt b.txt"
  },
  {
    "task": "Move a file",
    "powershell": "Move-Item a.txt archive\\",
    "bash": "mv a.txt archive/",
    "cmd": "move a.txt archive\\"
  },
  {
    "task": "Delete a file",
    "powershell": "Remove-Item file.txt",
    "bash": "rm file.txt",
    "cmd": "del file.txt"
  },
  {
    "task": "Delete a folder and contents",
    "powershell": "Remove-Item build -Recurse -Force",
    "bash": "rm -rf build",
    "cmd": "rmdir /s /q build"
  },
  {
    "task": "Print a file",
    "powershell": "Get-Content notes.txt",
    "bash": "cat notes.txt",
    "cmd": "type notes.txt"
  },
  {
    "task": "Last 20 lines of a file",
    "powershell": "Get-Content app.log -Tail 20",
    "bash": "tail -n 20 app.log",
    "cmd": "(no built-in: use PowerShell)"
  },
  {
    "task": "Follow a log live",
    "powershell": "Get-Content app.log -Tail 10 -Wait",
    "bash": "tail -f app.log",
    "cmd": "(no built-in: use PowerShell)"
  },
  {
    "task": "Search text in files (match case)",
    "powershell": "Select-String -Path *.log -Pattern ERROR -CaseSensitive",
    "bash": "grep -n ERROR *.log",
    "cmd": "findstr /n ERROR *.log"
  },
  {
    "task": "Search text in all subfolders (match case)",
    "powershell": "Get-ChildItem -Recurse -File | Select-String TODO -CaseSensitive",
    "bash": "grep -rn TODO .",
    "cmd": "findstr /s /n TODO *.*"
  },
  {
    "task": "Save output to a file",
    "powershell": "dir > out.txt",
    "bash": "ls > out.txt",
    "cmd": "dir > out.txt"
  },
  {
    "task": "Append output to a file",
    "powershell": "dir >> out.txt",
    "bash": "ls >> out.txt",
    "cmd": "dir >> out.txt"
  },
  {
    "task": "Clear the screen",
    "powershell": "Clear-Host",
    "bash": "clear",
    "cmd": "cls"
  },
  {
    "task": "Print text",
    "powershell": "Write-Output \"hello\"",
    "bash": "echo \"hello\"",
    "cmd": "echo hello"
  },
  {
    "task": "Read an environment variable",
    "powershell": "$env:PATH",
    "bash": "echo \"$PATH\"",
    "cmd": "echo %PATH%"
  },
  {
    "task": "Set a variable for this session",
    "powershell": "$env:MODE = \"dev\"",
    "bash": "export MODE=dev",
    "cmd": "set MODE=dev"
  },
  {
    "task": "Where is a program?",
    "powershell": "Get-Command python",
    "bash": "which python3",
    "cmd": "where python"
  },
  {
    "task": "Run only if the last command worked",
    "powershell": "npm test && git push   # PowerShell 7+",
    "bash": "npm test && git push",
    "cmd": "npm test && git push"
  },
  {
    "task": "Run a script in this folder",
    "powershell": ".\\script.ps1",
    "bash": "./script.sh",
    "cmd": "script.bat"
  },
  {
    "task": "List running processes",
    "powershell": "Get-Process",
    "bash": "ps aux",
    "cmd": "tasklist"
  },
  {
    "task": "Stop a program by name",
    "powershell": "Stop-Process -Name notepad",
    "bash": "pkill notepad",
    "cmd": "taskkill /im notepad.exe"
  },
  {
    "task": "Stop a process by ID",
    "powershell": "Stop-Process -Id 1234",
    "bash": "kill 1234",
    "cmd": "taskkill /pid 1234"
  },
  {
    "task": "Ping a host 4 times",
    "powershell": "Test-Connection example.com -Count 4",
    "bash": "ping -c 4 example.com",
    "cmd": "ping example.com"
  },
  {
    "task": "Is a port reachable?",
    "powershell": "Test-NetConnection example.com -Port 443",
    "bash": "nc -zv example.com 443",
    "cmd": "(no built-in: use PowerShell)"
  },
  {
    "task": "Show IP addresses",
    "powershell": "Get-NetIPAddress",
    "bash": "ip a",
    "cmd": "ipconfig"
  },
  {
    "task": "Download a file",
    "powershell": "Invoke-WebRequest URL -OutFile file.zip",
    "bash": "curl -LO URL",
    "cmd": "curl -LO URL"
  },
  {
    "task": "Help for a command",
    "powershell": "Get-Help Copy-Item -Examples",
    "bash": "man cp",
    "cmd": "copy /?"
  },
  {
    "task": "Command history",
    "powershell": "Get-History",
    "bash": "history",
    "cmd": "doskey /history"
  }
];
