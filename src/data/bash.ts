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
          title: 'Check current path & switch folders',
          command: 'pwd\ncd /var/log\ncd ~',
          explanation:
            'pwd prints your current directory; cd moves into another path, and "~" is a shortcut for your home folder.',
          example: 'cd -   # Jump back to the previous folder',
          keywords: ['pwd', 'cd', 'home', 'directory', 'navigate', 'path'],
        },
        {
          id: 'bash-ls',
          title: 'List files with details and sizes',
          command: 'ls -lah',
          explanation:
            'Lists files in long detail (-l), includes hidden dot-files (-a), and shows human-readable sizes like KB/MB (-h).',
          keywords: ['ls', 'list', 'files', 'hidden', 'size'],
        },
        {
          id: 'bash-mkdir-touch',
          title: 'Create folders or an empty file',
          command: 'mkdir -p project/src/utils\ntouch README.md',
          explanation:
            'mkdir -p creates nested folders in one step without failing if parents already exist; touch creates an empty file.',
          keywords: ['mkdir', 'touch', 'create', 'folder', 'file'],
        },
        {
          id: 'bash-cp-mv',
          title: 'Copy, move, or rename files',
          command: 'cp -r folder_a/ folder_b/\nmv old_name.txt new_name.txt',
          explanation:
            'cp copies files (add -r to copy folders recursively); mv moves items to a new location or renames them in place.',
          keywords: ['cp', 'mv', 'copy', 'move', 'rename'],
        },
        {
          id: 'bash-rm',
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
          title: 'Read files or follow live log output',
          command: 'head -n 20 data.csv\ntail -f /var/log/syslog',
          explanation:
            'head shows the top lines of a file; tail -f follows the bottom of a file in real time as new log lines are written (Ctrl+C to exit).',
          example: 'cat notes.txt   # Print an entire short file',
          keywords: ['cat', 'head', 'tail', 'log', 'read', 'follow'],
        },
        {
          id: 'bash-grep',
          title: 'Search text across folders',
          command: 'grep -rn "TODO" ./src',
          explanation:
            'Recursively (-r) searches every file in ./src for "TODO" and prints the filename plus line number (-n). Add -i to ignore case.',
          example: 'grep -rni "timeout" ./logs',
          keywords: ['grep', 'search', 'find', 'text', 'lines', 'pattern'],
        },
        {
          id: 'bash-find',
          title: 'Locate files by name or size',
          command: 'find . -name "*.py" -type f',
          explanation:
            'Walks through the current folder and all subfolders to list every file (-type f) ending in .py.',
          example: 'find /var/log -size +50M',
          keywords: ['find', 'locate', 'search', 'filename', 'files'],
        },
        {
          id: 'bash-wc',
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
          title: 'Make a script executable or set permissions',
          command: 'chmod +x deploy.sh\nchmod 600 ~/.ssh/id_ed25519',
          explanation:
            '+x lets you run a shell script with ./deploy.sh. Numeric mode 600 restricts a sensitive key file so only you can read/write it.',
          keywords: ['chmod', 'permissions', 'executable', 'script', 'ssh'],
        },
        {
          id: 'bash-chown',
          title: 'Change file owner and group',
          command: 'sudo chown -R $USER:$USER ./app',
          explanation:
            'Transfers ownership of a folder and its contents (-R) to your current user account.',
          keywords: ['chown', 'owner', 'group', 'permissions'],
        },
        {
          id: 'bash-sudo',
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
          title: 'Find a running process and stop it',
          command: 'ps aux | grep python\nkill -15 <PID>',
          explanation:
            'Lists running programs filtered by name, then asks a process ID (PID) to exit gracefully (-15). Use kill -9 only if it refuses to stop.',
          keywords: ['ps', 'kill', 'process', 'pid', 'stop', 'running'],
        },
        {
          id: 'bash-df-du',
          title: 'Check free disk space & folder sizes',
          command: 'df -h\ndu -sh *',
          explanation:
            'df -h shows remaining free space on mounted drives; du -sh * totals the size of each file and folder right here.',
          keywords: ['disk', 'space', 'storage', 'df', 'du', 'size'],
        },
        {
          id: 'bash-top',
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
          title: 'Pipe output or save it to a file',
          command:
            'cat access.log | grep "404" > errors.txt\necho "Done" >> run.log',
          explanation:
            '"|" sends one command’s output into the next; ">" overwrites a file with the output; ">>" appends to the end of a file.',
          keywords: ['pipe', 'redirect', 'output', 'append', 'overwrite'],
        },
        {
          id: 'bash-curl',
          title: 'Fetch a URL or test a REST API',
          command:
            'curl -s https://api.github.com/zen\ncurl -I https://example.com',
          explanation:
            'Downloads web data or checks response headers (-I) directly from the terminal without opening a browser.',
          keywords: ['curl', 'http', 'api', 'download', 'headers', 'web'],
        },
        {
          id: 'bash-ssh',
          title: 'Connect securely to a remote server',
          command: 'ssh user@server-ip-or-domain',
          explanation:
            'Opens an encrypted remote terminal session on another Linux computer or cloud virtual machine.',
          example: 'scp file.txt user@server:/tmp/   # Copy a file over SSH',
          keywords: ['ssh', 'scp', 'remote', 'server', 'connect'],
        },
        {
          id: 'bash-tar',
          title: 'Compress or extract a .tar.gz archive',
          command:
            'tar -czvf archive.tar.gz ./my-folder\ntar -xzvf archive.tar.gz',
          explanation:
            'Packs a folder into a compressed .tar.gz file (-c create, -z gzip) or unpacks it (-x extract).',
          keywords: ['tar', 'zip', 'gzip', 'compress', 'extract', 'archive'],
        },
      ],
    },
  ],
};
