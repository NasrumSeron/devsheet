import { CheatsheetTopic } from '../types/cheatsheet';

export const gitTopic: CheatsheetTopic = {
  id: 'git',
  title: 'Git',
  shortTitle: 'Git',
  categoryLabel: 'Version Control',
  group: 'core',
  summary:
    'Tracks every change you make to files over time so you can undo mistakes, compare versions, and collaborate with teammates on GitHub without overwriting each other’s work.',
  whenToUse:
    'Use Git on any coding, documentation, or configuration folder whenever you want a full history of edits, safe experimentation branches, or backups synced to GitHub.',
  everydayAnalogy:
    'Think of Git like “Track Changes” combined with video-game save checkpoints—you can save named snapshots anytime and jump back if something breaks.',
  sections: [
    {
      id: 'git-setup',
      title: 'Setup & Starting a Project',
      purpose:
        'Identify yourself once on a computer and either start tracking a new folder or download an existing project from GitHub.',
      entries: [
        {
          id: 'git-config-identity',
          title: 'Set your name and email',
          command:
            'git config --global user.name "Your Name"\ngit config --global user.email "you@example.com"',
          explanation:
            'Stamps your name and email onto every save point (commit) you create on this machine.',
          keywords: ['config', 'setup', 'identity', 'email', 'username'],
        },
        {
          id: 'git-init',
          title: 'Start tracking the current folder',
          command: 'git init',
          explanation:
            'Turns a regular folder on your computer into a Git repository by creating a hidden .git history folder.',
          keywords: ['init', 'create', 'new', 'repository', 'repo'],
        },
        {
          id: 'git-clone',
          title: 'Download an existing repository',
          command: 'git clone https://github.com/user/repo.git',
          explanation:
            'Copies a complete project and its entire edit history from GitHub onto your computer.',
          example: 'git clone https://github.com/user/repo.git my-folder',
          keywords: ['clone', 'download', 'github', 'copy', 'url'],
        },
      ],
    },
    {
      id: 'git-daily',
      title: 'Everyday Save Workflow',
      purpose:
        'Check what changed, pick which files belong in your next snapshot, and save that snapshot with a clear message.',
      entries: [
        {
          id: 'git-status',
          title: 'Check what files changed',
          command: 'git status',
          explanation:
            'Shows which files are new, modified, or staged for saving—safe to run as often as you want.',
          keywords: ['status', 'check', 'modified', 'untracked', 'files'],
        },
        {
          id: 'git-add',
          title: 'Stage files for your next snapshot',
          command: 'git add filename.txt\ngit add .',
          explanation:
            'Marks specific files (or "." for all changed files in the current folder) to be included in your next commit.',
          keywords: ['add', 'stage', 'prepare', 'all'],
        },
        {
          id: 'git-commit',
          title: 'Save a permanent snapshot',
          command: 'git commit -m "Describe what you changed"',
          explanation:
            'Records all staged files into project history with a short note explaining why the change was made.',
          example: 'git commit -m "Add login form validation"',
          keywords: ['commit', 'save', 'snapshot', 'message'],
        },
        {
          id: 'git-diff',
          title: 'Preview exact line changes',
          command: 'git diff',
          explanation:
            'Displays line-by-line additions (+) and deletions (-) you have not staged yet. Add --staged to inspect staged files.',
          example: 'git diff --staged',
          keywords: ['diff', 'compare', 'changes', 'lines', 'review'],
        },
        {
          id: 'git-log',
          title: 'View compact save history',
          command: 'git log --oneline --graph -n 10',
          explanation:
            'Lists the 10 most recent commits in a clean one-line-per-commit timeline with branch visuals.',
          keywords: ['log', 'history', 'commits', 'oneline', 'graph'],
        },
      ],
    },
    {
      id: 'git-branching',
      title: 'Branches & Merging',
      purpose:
        'Work on new features or bug fixes in an isolated sandbox without risking the stable main version.',
      entries: [
        {
          id: 'git-branch-list',
          title: 'List local branches',
          command: 'git branch',
          explanation:
            'Shows all branches on your computer and highlights your active branch with an asterisk (*).',
          keywords: ['branch', 'list', 'current'],
        },
        {
          id: 'git-switch-create',
          title: 'Create and switch to a new branch',
          command: 'git switch -c feature/new-idea',
          explanation:
            'Creates a fresh workspace branch starting from where you are now and moves you onto it immediately.',
          example: 'git switch main   # Switch back to main',
          keywords: ['switch', 'checkout', 'branch', 'create', 'new'],
        },
        {
          id: 'git-merge',
          title: 'Combine another branch into the current one',
          command: 'git merge feature/new-idea',
          explanation:
            'Brings all commits from the named branch into whichever branch you currently have checked out.',
          keywords: ['merge', 'combine', 'integrate', 'main'],
        },
        {
          id: 'git-branch-delete',
          title: 'Delete a finished branch',
          command: 'git branch -d feature/new-idea',
          explanation:
            'Safely removes a local branch after its changes have already been merged. Use -D only to force-delete unmerged work.',
          keywords: ['delete', 'remove', 'cleanup', 'branch'],
        },
      ],
    },
    {
      id: 'git-remote',
      title: 'Syncing with GitHub (Remotes)',
      purpose:
        'Send your saved commits up to GitHub and download teammates’ updates back to your computer.',
      entries: [
        {
          id: 'git-remote-add',
          title: 'Connect a local folder to GitHub',
          command: 'git remote add origin https://github.com/user/repo.git',
          explanation:
            'Links your local repository to an online GitHub repository using the standard nickname "origin".',
          keywords: ['remote', 'origin', 'github', 'link', 'connect'],
        },
        {
          id: 'git-push',
          title: 'Upload commits to GitHub',
          command: 'git push -u origin main',
          explanation:
            'Sends your local commits to GitHub. Using -u the first time links the branch so later you only need "git push".',
          example: 'git push',
          keywords: ['push', 'upload', 'sync', 'github', 'publish'],
        },
        {
          id: 'git-pull',
          title: 'Download and apply latest updates',
          command: 'git pull',
          explanation:
            'Fetches new commits from GitHub and automatically merges them into your current branch.',
          keywords: ['pull', 'download', 'update', 'sync', 'latest'],
        },
        {
          id: 'git-fetch',
          title: 'Check for remote updates without changing files',
          command: 'git fetch --all',
          explanation:
            'Downloads knowledge of remote commits and branches safely without modifying your working files yet.',
          keywords: ['fetch', 'check', 'remote', 'safe'],
        },
      ],
    },
    {
      id: 'git-undo',
      title: 'Undoing Mistakes & Stashing',
      purpose:
        'Temporarily set aside half-finished edits or roll back unwanted changes without panicking.',
      entries: [
        {
          id: 'git-stash',
          title: 'Temporarily shelve unfinished work',
          command: 'git stash\ngit stash pop',
          explanation:
            'Tucks away uncommitted edits so you have a clean folder (e.g., to switch branches), then "pop" brings them right back.',
          example: 'git stash list',
          keywords: ['stash', 'shelve', 'temporary', 'save', 'pop'],
        },
        {
          id: 'git-restore',
          title: 'Discard edits in a single file',
          command: 'git restore filename.txt',
          explanation:
            'Reverts one file back to its last committed state. Use --staged to unstage a file without losing your edits.',
          example: 'git restore --staged filename.txt',
          caution:
            'Uncommitted edits in that file are permanently discarded unless you include --staged.',
          keywords: ['restore', 'undo', 'discard', 'unstage', 'file'],
        },
        {
          id: 'git-revert',
          title: 'Safely undo a published commit',
          command: 'git revert <commit-hash>',
          explanation:
            'Creates a brand-new commit that reverses an older commit—safe to use even after pushing to GitHub.',
          keywords: ['revert', 'undo', 'safe', 'rollback', 'commit'],
        },
        {
          id: 'git-reset-hard',
          title: 'Wipe local edits and rewind to an earlier commit',
          command: 'git reset --hard HEAD~1',
          explanation:
            'Moves your branch backward by one commit and resets all files to match that older snapshot.',
          caution:
            'Destructive: permanently erases uncommitted local changes and rewrites branch history. Avoid on shared branches.',
          keywords: ['reset', 'hard', 'rewind', 'undo', 'destructive'],
        },
      ],
    },
  ],
};
