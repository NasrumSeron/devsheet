# DevSheet — Developer Quick Reference Guide

A clean, readable, zero-backend web reference guide covering everyday commands and workflows with plain-English explanations for developers and occasional coders alike.

## Topics Covered

- **Git** — Setup, daily commit workflow, branching & merging, syncing with GitHub, and safely undoing mistakes.
- **PowerShell** — Navigation, reading & searching logs, object pipelines (`Where-Object`, `Select-Object`), processes/services, and networking.
- **Linux Bash** — Navigation, `grep`/`find`, permissions (`chmod`/`chown`), disk & process monitoring, pipes, `curl`, `ssh`, and `tar`.
- **Docker & Compose** — Containers, logs, exec, images and builds, Compose stacks, cleanup.
- **SQL Basics** — SELECT/WHERE, sorting, GROUP BY, JOINs, CTEs, safe UPDATE/DELETE, SQLite and Python.
- **PowerShell ↔ Bash ↔ CMD** — Side-by-side lookup table of everyday tasks in all three shells.
- **Python & Common Libraries** — Core Python fundamentals & virtual environments, **Pandas** (DataFrames/CSV), **NumPy** (arrays/math), and **Requests** (REST APIs).
- **Specialized Python ML Expansions**:
  - **Scikit-Learn** — Train/test splits, Pipelines, classification/regression/clustering, metrics, tuning, and `joblib` saving.
  - **Matplotlib** — Line, scatter, bar and histogram charts, subplots, styling and saving figures.
  - **TensorFlow & Keras** — Tensors & GPU check, Sequential & CNN layers, compiling, training with `EarlyStopping`, `tf.data`, and `.keras` export.

## Features

- **You can also use** box on each command: aliases, short forms and older equivalents.
- **I want to…** recipe cards: step-by-step fixes for common jobs.
- Risk tags (Safe / Changes files / Destructive) and a Beginner / All filter.

- Instant global search across all commands, libraries, and plain-English descriptions (`/` or `Cmd/Ctrl + K`).
- One-click copy buttons with visual confirmation.
- Crisp light documentation theme with optional dark mode toggle.
- Print / Save as PDF layout and one-click `.md` Markdown cheatsheet downloads.
- Pre-configured for free public hosting on **GitHub Pages**.

## Run Locally

```bash
npm install
npm run dev
```

## Publish on GitHub Pages

1. Create a new public repository on GitHub.
2. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Publish DevSheet reference guide"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. GitHub automatically runs `.github/workflows/deploy.yml` and publishes your live site at:
   `https://<your-username>.github.io/<repo-name>/`

## Customizing Content

All cheatsheet entries are stored as clean TypeScript data files inside `src/data/`. Edit or add entries in `git.ts`, `powershell.ts`, `bash.ts`, `python.ts`, or `pythonExpansions.ts`, then push to `main` to update your live guide automatically.
