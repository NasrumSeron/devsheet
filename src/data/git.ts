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
          alternatives: [
            {
              "command": "git config --global --list",
              "note": "check what is set"
            },
            {
              "command": "git config user.email \"work@company.com\"",
              "note": "this repo only (no --global)"
            },
            {
              "command": "git config --global init.defaultBranch main",
              "note": "new repos start on main"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Set your name and email',
          command:
            'git config --global user.name "Your Name"\ngit config --global user.email "you@example.com"',
          explanation:
            'Stamps your name and email onto every save point (commit) you create on this machine.',
          keywords: ['config', 'setup', 'identity', 'email', 'username'],
        },
        {
          id: 'git-init',
          alternatives: [
            {
              "command": "git init -b main",
              "note": "start with a branch called main"
            },
            {
              "command": "gh repo create",
              "note": "create the GitHub repo too (GitHub CLI)"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Start tracking the current folder',
          command: 'git init',
          explanation:
            'Turns a regular folder on your computer into a Git repository by creating a hidden .git history folder.',
          keywords: ['init', 'create', 'new', 'repository', 'repo'],
        },
        {
          id: 'git-clone',
          alternatives: [
            {
              "command": "git clone git@github.com:user/repo.git",
              "note": "SSH address (needs an SSH key on GitHub)"
            },
            {
              "command": "gh repo clone user/repo",
              "note": "GitHub CLI"
            },
            {
              "command": "git clone --depth 1 URL",
              "note": "latest snapshot only, faster"
            }
          ],
          risk: 'changes',
          level: 'beginner',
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
          alternatives: [
            {
              "command": "git status -s",
              "note": "short: one line per file"
            },
            {
              "command": "git status -sb",
              "note": "short + branch and ahead/behind"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'Check what files changed',
          command: 'git status',
          explanation:
            'Shows which files are new, modified, or staged for saving—safe to run as often as you want.',
          keywords: ['status', 'check', 'modified', 'untracked', 'files'],
        },
        {
          id: 'git-add',
          alternatives: [
            {
              "command": "git add -A",
              "note": "everything in the whole repo, including deletions"
            },
            {
              "command": "git add -p",
              "note": "pick which changes to stage, piece by piece"
            },
            {
              "command": "git add src/*.py",
              "note": "a pattern"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Stage files for your next snapshot',
          command: 'git add filename.txt\ngit add .',
          explanation:
            'Marks specific files (or "." for all changed files in the current folder) to be included in your next commit.',
          keywords: ['add', 'stage', 'prepare', 'all'],
        },
        {
          id: 'git-commit',
          alternatives: [
            {
              "command": "git commit -am \"Message\"",
              "note": "add + commit in one, tracked files only (new files skipped)"
            },
            {
              "command": "git commit",
              "note": "opens your editor for a longer message"
            },
            {
              "command": "git commit --amend -m \"Better message\"",
              "note": "fix the last commit (only before you push)"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Save a permanent snapshot',
          command: 'git commit -m "Describe what you changed"',
          explanation:
            'Records all staged files into project history with a short note explaining why the change was made.',
          example: 'git commit -m "Add login form validation"',
          keywords: ['commit', 'save', 'snapshot', 'message'],
        },
        {
          id: 'git-diff',
          alternatives: [
            {
              "command": "git diff --staged",
              "note": "what you already staged (alias: --cached)"
            },
            {
              "command": "git diff main..feature/x",
              "note": "between two branches"
            },
            {
              "command": "git diff --stat",
              "note": "files and line counts only"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'Preview exact line changes',
          command: 'git diff',
          explanation:
            'Displays line-by-line additions (+) and deletions (-) you have not staged yet. Add --staged to inspect staged files.',
          example: 'git diff --staged',
          keywords: ['diff', 'compare', 'changes', 'lines', 'review'],
        },
        {
          id: 'git-log',
          alternatives: [
            {
              "command": "git log --oneline",
              "note": "one line per commit"
            },
            {
              "command": "git log -p file.py",
              "note": "full history of one file"
            },
            {
              "command": "git log --author=\"Sam\" --since=\"2 weeks ago\"",
              "note": "filter by person and date"
            }
          ],
          risk: 'safe',
          level: 'beginner',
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
          alternatives: [
            {
              "command": "git branch -a",
              "note": "include remote branches"
            },
            {
              "command": "git branch -vv",
              "note": "with last commit and tracking info"
            }
          ],
          risk: 'safe',
          level: 'beginner',
          title: 'List local branches',
          command: 'git branch',
          explanation:
            'Shows all branches on your computer and highlights your active branch with an asterisk (*).',
          keywords: ['branch', 'list', 'current'],
        },
        {
          id: 'git-switch-create',
          alternatives: [
            {
              "command": "git checkout -b feature/new-idea",
              "note": "older form, same result (still in many tutorials)"
            },
            {
              "command": "git switch main",
              "note": "switch to an existing branch"
            },
            {
              "command": "git switch -",
              "note": "back to the previous branch"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Create and switch to a new branch',
          command: 'git switch -c feature/new-idea',
          explanation:
            'Creates a fresh workspace branch starting from where you are now and moves you onto it immediately.',
          example: 'git switch main   # Switch back to main',
          keywords: ['switch', 'checkout', 'branch', 'create', 'new'],
        },
        {
          id: 'git-merge',
          alternatives: [
            {
              "command": "git merge --no-ff feature/new-idea",
              "note": "always record a merge commit"
            },
            {
              "command": "git rebase main",
              "note": "replay your commits on top of main (rewrites history: local branches only)"
            },
            {
              "command": "git merge --abort",
              "note": "give up a merge that has conflicts"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Combine another branch into the current one',
          command: 'git merge feature/new-idea',
          explanation:
            'Brings all commits from the named branch into whichever branch you currently have checked out.',
          keywords: ['merge', 'combine', 'integrate', 'main'],
        },
        {
          id: 'git-branch-delete',
          alternatives: [
            {
              "command": "git branch -D feature/new-idea",
              "note": "force delete, even if not merged (loses work)"
            },
            {
              "command": "git push origin --delete feature/new-idea",
              "note": "delete it on GitHub"
            }
          ],
          risk: 'destructive',
          level: 'beginner',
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
          alternatives: [
            {
              "command": "git remote -v",
              "note": "check where origin points"
            },
            {
              "command": "git remote set-url origin git@github.com:user/repo.git",
              "note": "change the address (e.g. HTTPS to SSH)"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Connect a local folder to GitHub',
          command: 'git remote add origin https://github.com/user/repo.git',
          explanation:
            'Links your local repository to an online GitHub repository using the standard nickname "origin".',
          keywords: ['remote', 'origin', 'github', 'link', 'connect'],
        },
        {
          id: 'git-push',
          alternatives: [
            {
              "command": "git push",
              "note": "after the first -u, plain push is enough"
            },
            {
              "command": "git push -u origin feature/x",
              "note": "first push of a new branch"
            },
            {
              "command": "git push --force-with-lease",
              "note": "after rewriting your own branch; refuses if someone else pushed"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Upload commits to GitHub',
          command: 'git push -u origin main',
          explanation:
            'Sends your local commits to GitHub. Using -u the first time links the branch so later you only need "git push".',
          example: 'git push',
          keywords: ['push', 'upload', 'sync', 'github', 'publish'],
        },
        {
          id: 'git-pull',
          alternatives: [
            {
              "command": "git pull --rebase",
              "note": "put your local commits on top, no merge commit"
            },
            {
              "command": "git fetch && git merge",
              "note": "the two steps pull does"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Download and apply latest updates',
          command: 'git pull',
          explanation:
            'Fetches new commits from GitHub and automatically merges them into your current branch.',
          keywords: ['pull', 'download', 'update', 'sync', 'latest'],
        },
        {
          id: 'git-fetch',
          alternatives: [
            {
              "command": "git fetch",
              "note": "just origin"
            },
            {
              "command": "git fetch --prune",
              "note": "also forget branches deleted on GitHub"
            }
          ],
          risk: 'safe',
          level: 'next',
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
          alternatives: [
            {
              "command": "git stash push -m \"half-done login\"",
              "note": "with a label"
            },
            {
              "command": "git stash -u",
              "note": "include new untracked files"
            },
            {
              "command": "git stash list",
              "note": "see all stashes"
            },
            {
              "command": "git stash apply",
              "note": "restore but keep it in the list"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Temporarily shelve unfinished work',
          command: 'git stash\ngit stash pop',
          explanation:
            'Tucks away uncommitted edits so you have a clean folder (e.g., to switch branches), then "pop" brings them right back.',
          example: 'git stash list',
          keywords: ['stash', 'shelve', 'temporary', 'save', 'pop'],
        },
        {
          id: 'git-restore',
          alternatives: [
            {
              "command": "git checkout -- filename.txt",
              "note": "older form, same result"
            },
            {
              "command": "git restore --staged filename.txt",
              "note": "unstage only; keeps your edits"
            },
            {
              "command": "git restore .",
              "note": "discard all unstaged edits (careful)"
            }
          ],
          risk: 'destructive',
          level: 'beginner',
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
          alternatives: [
            {
              "command": "git revert HEAD",
              "note": "undo the latest commit"
            },
            {
              "command": "git revert --no-edit <hash>",
              "note": "skip the message editor"
            }
          ],
          risk: 'changes',
          level: 'next',
          title: 'Safely undo a published commit',
          command: 'git revert <commit-hash>',
          explanation:
            'Creates a brand-new commit that reverses an older commit—safe to use even after pushing to GitHub.',
          keywords: ['revert', 'undo', 'safe', 'rollback', 'commit'],
        },
        {
          id: 'git-reset-hard',
          alternatives: [
            {
              "command": "git reset --soft HEAD~1",
              "note": "undo the commit, keep changes staged (safe)"
            },
            {
              "command": "git reset HEAD~1",
              "note": "undo the commit, keep changes unstaged"
            },
            {
              "command": "git reflog",
              "note": "find the 'lost' commit hash to get it back"
            }
          ],
          risk: 'destructive',
          level: 'next',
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
    {
      "id": "git-inspect-share",
      "title": "Ignore, Inspect & Share",
      "purpose": "Keep junk and secrets out of the repo, see who changed what, mark releases and open pull requests.",
      "entries": [
        {
          "id": "git-ignore",
          "title": "Ignore files Git should never track",
          "command": "printf '.venv/\\nnode_modules/\\n.env\\n__pycache__/\\ndist/\\n' >> .gitignore\ngit add .gitignore",
          "explanation": "Lists folders and files Git should skip. Add it before your first commit so secrets (.env) and big folders never get in.",
          "caution": ".gitignore does not untrack files already committed. Use git rm --cached for those.",
          "alternatives": [
            {
              "command": "git check-ignore -v .env",
              "note": "why is this file ignored?"
            },
            {
              "command": "git rm --cached .env",
              "note": "stop tracking but keep it on your disk; teammates' copies are deleted on their next pull"
            }
          ],
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "gitignore",
            "ignore",
            "env",
            "secrets",
            "untrack"
          ]
        },
        {
          "id": "git-show",
          "title": "See exactly what one commit changed",
          "command": "git show <commit-hash>",
          "explanation": "Prints the message, author and full diff of one commit.",
          "alternatives": [
            {
              "command": "git show HEAD",
              "note": "the latest commit"
            },
            {
              "command": "git show --stat HEAD",
              "note": "files only"
            },
            {
              "command": "git show main:src/app.py",
              "note": "a file as it is on another branch"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "show",
            "commit",
            "inspect",
            "diff"
          ]
        },
        {
          "id": "git-blame",
          "title": "Who last changed each line",
          "command": "git blame src/app.py",
          "explanation": "Shows the commit, author and date for every line. Use it to find the commit message that explains odd code.",
          "alternatives": [
            {
              "command": "git blame -L 10,30 src/app.py",
              "note": "only lines 10 to 30"
            },
            {
              "command": "git log -S \"api_key\"",
              "note": "find commits that added or removed a piece of text"
            }
          ],
          "risk": "safe",
          "level": "next",
          "keywords": [
            "blame",
            "who",
            "history",
            "line",
            "author"
          ]
        },
        {
          "id": "git-tag",
          "title": "Mark a release with a tag",
          "command": "git tag -a v1.0.0 -m \"First release\"\ngit push origin v1.0.0",
          "explanation": "A tag is a permanent name for one commit, used for versions. Tags are not pushed unless you push them.",
          "alternatives": [
            {
              "command": "git tag",
              "note": "list tags"
            },
            {
              "command": "git push --tags",
              "note": "push all tags"
            }
          ],
          "risk": "changes",
          "level": "next",
          "keywords": [
            "tag",
            "release",
            "version"
          ]
        },
        {
          "id": "git-pr",
          "title": "Open a pull request from the terminal",
          "command": "git push -u origin feature/login\ngh pr create --fill",
          "explanation": "Pushes your branch, then the GitHub CLI opens a PR using your commit messages as the title and body.",
          "alternatives": [
            {
              "command": "gh pr status",
              "note": "your open PRs"
            },
            {
              "command": "gh pr checkout 42",
              "note": "try someone's PR locally"
            },
            {
              "command": "gh pr merge --squash",
              "note": "merge it"
            }
          ],
          "risk": "changes",
          "level": "next",
          "keywords": [
            "pull request",
            "pr",
            "gh",
            "github cli",
            "review"
          ]
        },
        {
          "id": "git-ssh-github",
          "title": "Connect to GitHub with an SSH key",
          "command": "ssh-keygen -t ed25519 -C \"my laptop\"\nssh -T git@github.com",
          "explanation": "Make a key, paste the .pub file's contents into GitHub > Settings > SSH keys, then test. No more password prompts on push.",
          "alternatives": [
            {
              "command": "gh auth login",
              "note": "GitHub CLI login, sets up HTTPS or SSH for you"
            }
          ],
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "ssh",
            "key",
            "github",
            "auth",
            "login",
            "password"
          ]
        }
      ]
    },
    {
      id: 'git-recipes',
      kind: 'recipes',
      title: 'fix common Git mistakes',
      purpose:
        'Step-by-step fixes for the situations every developer hits: wrong branch, conflicts, lost commits, leaked secrets.',
      entries: [
        {
          id: 'git-recipe-undo-last-commit',
          alternatives: [
            {
              "command": "git reset HEAD~1",
              "note": "same, but changes left unstaged"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Undo the last commit but keep my changes',
          command:
            '# Check what the last commit was\ngit log --oneline -n 1\n# Undo it, keep the changes staged\ngit reset --soft HEAD~1\n# Confirm\ngit status',
          explanation:
            'Moves your branch back by one commit while keeping all file changes staged so you can edit them or rewrite your commit message.',
          keywords: ['undo', 'commit', 'soft', 'reset', 'recipe', 'keep changes'],
        },
        {
          "id": "git-recipe-new-project",
          "title": "Start a project and put it on GitHub",
          "command": "# In your project folder\ngit init -b main\n# Keep junk and secrets out\nprintf '.venv/\\nnode_modules/\\n.env\\n' > .gitignore\n# First snapshot\ngit add .\ngit commit -m \"Initial commit\"\n# Create an EMPTY repo on github.com, then link and push\ngit remote add origin https://github.com/user/repo.git\ngit push -u origin main",
          "explanation": "Create the GitHub repo without a README, or the first push will be rejected because the histories differ.",
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "new",
            "start",
            "github",
            "first push",
            "recipe"
          ]
        },
        {
          "id": "git-recipe-conflict",
          "title": "Fix a merge conflict",
          "command": "# See which files clash\ngit status\n# Open each file and keep the right lines; delete the <<<<<<< ======= >>>>>>> markers\ncode conflicted_file.py\n# Mark it fixed\ngit add conflicted_file.py\n# Finish the merge\ngit commit",
          "explanation": "Lost? git merge --abort puts everything back to before the merge.",
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "conflict",
            "merge",
            "markers",
            "resolve",
            "recipe"
          ]
        },
        {
          "id": "git-recipe-wrong-branch",
          "title": "I committed to main instead of a branch",
          "command": "# Make a branch that keeps the commit\ngit branch feature/my-work\n# Move main back one commit (only if NOT pushed yet)\ngit reset --hard HEAD~1\n# Continue on the new branch\ngit switch feature/my-work",
          "explanation": "Works for unpushed commits. If you already pushed to main, use git revert instead.",
          "caution": "Commit or git stash any other edits first: --hard throws away uncommitted changes.",
          "risk": "destructive",
          "level": "next",
          "keywords": [
            "wrong branch",
            "main",
            "move commit",
            "recipe"
          ]
        },
        {
          "id": "git-recipe-unstage",
          "title": "Unstage a file I added by mistake",
          "command": "git restore --staged secrets.txt\n# Check\ngit status",
          "explanation": "The file stays on disk with your edits; it's just no longer in the next commit.",
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "unstage",
            "add",
            "mistake",
            "recipe"
          ]
        },
        {
          "id": "git-recipe-reflog",
          "title": "Get back a commit I lost (after reset or a deleted branch)",
          "command": "# Every place HEAD has been, newest first\ngit reflog\n# Make a branch at the hash you want back\ngit branch rescue <hash>\ngit switch rescue",
          "explanation": "Git keeps old commits for a while even after reset --hard. reflog is your undo history.",
          "risk": "changes",
          "level": "next",
          "keywords": [
            "reflog",
            "lost",
            "recover",
            "undo reset",
            "recipe"
          ]
        },
        {
          "id": "git-recipe-secret",
          "title": "I committed a password or API key",
          "command": "# 1. Revoke or rotate the key at the provider FIRST\n# 2. Stop tracking the file\ngit rm --cached .env\n# 3. Ignore it from now on\necho .env >> .gitignore\ngit add .gitignore\ngit commit -m \"Remove .env from repo\"",
          "explanation": "The key is still in old commits. Once pushed to a public repo, assume it's stolen: rotating it is the real fix.",
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "secret",
            "password",
            "api key",
            "env",
            "leak",
            "recipe"
          ]
        },
        {
          "id": "git-recipe-update-branch",
          "title": "Bring my branch up to date with main",
          "command": "git switch main\ngit pull\ngit switch feature/x\ngit merge main",
          "explanation": "Brings in other people's changes so your PR merges cleanly. Fix any conflicts with the recipe above.",
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "update",
            "sync",
            "main",
            "behind",
            "recipe"
          ]
        },
      ],
    },
  ],
};
