# DevSheet — Developer Quick Reference Guide

A clean, readable, and publicly hostable web cheatsheet covering **Git**, **PowerShell**, **Linux Bash**, and **Python** (including **Pandas**, **NumPy**, and **Requests**), with dedicated **Scikit-Learn** and **TensorFlow** machine learning expansion guides. Built to serve both active developers needing fast syntax lookup and occasional coders who benefit from plain-English explanations of what each tool and command does.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> The following choices were confirmed during intake and directly shape the design and architecture below. Please review and approve to begin implementation, or request any adjustments.

- **Confirmed Visual Theme**: Crisp light documentation aesthetic as the default, paired with a full light/dark mode toggle.
- **Confirmed Layout**: Persistent left sidebar navigation paired with searchable, scannable command cards and nested Python ML expansions.
- **Confirmed Utilities & Hosting**: Instant global search across commands and plain-English descriptions, one-click copy with visual confirmation, print-friendly PDF view + `.md` Markdown cheatsheet download, and ready-to-publish GitHub Pages static build configuration with a step-by-step hosting guide.
- **Recommended Default — Plain-English Purpose Primers**: Every cheatsheet opens with a concise "What is this & when should I use it?" card, and every command pairs syntax with a short jargon-free explanation plus explicit text cautions on destructive commands (e.g., `rm -rf`, `git reset --hard`).

---

## 1. Overview & Core Concept

- **What It Does**: Provides a fast, zero-backend static web reference organizing essential everyday commands, library patterns, and workflows across 6 structured guides: **Git**, **PowerShell**, **Linux Bash**, **Python Core & Data Libraries** (Core Python, Pandas, NumPy, Requests), and two specialized Python expansion guides (**Scikit-Learn** and **TensorFlow**).
- **Target Audience / Persona**:
  - Developers looking up exact syntax, flags, or library patterns in seconds.
  - Occasional coders, analysts, and learners who want a calm, jargon-free explanation of *why* and *when* to use each command without wading through dense official documentation.
- **Key Value**: Replaces scattered bookmarks and wall-of-text markdown files with a clean, searchable, copy-ready, printable reference that can be published to GitHub Pages for free in minutes.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Topic Browsing & Python Expansions**: Users open the app directly into the reference workspace with a left sidebar listing core topics (**Git**, **PowerShell**, **Linux Bash**, **Python**) and clearly nested expansion tracks under Python (**Scikit-Learn** and **TensorFlow**). Selecting a topic displays a plain-English intro banner, quick jump anchors to its sub-sections (e.g., inside Python: Core, Pandas, NumPy, Requests, plus links into the ML expansions), and clean command cards.
2. **Instant Global Search**: Typing in the search bar (or pressing `/` or `Ctrl/Cmd + K`) immediately filters across *every* topic, library, command, and plain-English description. Results group cleanly by topic with match counts and a one-click clear control to return to normal browsing.
3. **One-Click Copy & Caution Clarity**: Clicking the copy button on any command or multi-line snippet copies the exact code to the clipboard and switches the button to a brief confirmation state (`Copied` with a check icon, settling within 150ms). Commands that permanently alter files or history display an explicit inline caution note (labeled text + amber/crimson semantic color, never color alone).
4. **Export, Print & GitHub Hosting**:
   - **Download Markdown**: Exports either the active topic or the full handbook as a cleanly formatted `.md` file for offline reading or committing straight to a repository.
   - **Print / Save PDF**: Triggers browser print with dedicated print styles that hide navigation chrome and paginate command tables cleanly.
   - **Host on GitHub Guide**: Opens a clean modal displaying the exact 4-step workflow and copyable Git commands to publish the static site publicly via GitHub Pages.

### Visual Identity & Theme

- **Aesthetic Direction**: Modern technical editorial documentation — calm, high-contrast, structured, and approachable rather than dark-neon or cluttered.
- **Color Palette & Mood (60-30-10 Discipline)**:
  - *Light Mode (Default)*: Crisp canvas (`--background: #FFFFFF`), soft cool-slate sidebar and code surfaces (`--surface: #F8FAFC`, hairline borders `#E2E8F0`), deep charcoal primary text (`#0F172A`), muted slate secondary prose (`#475569`), and a disciplined cobalt accent (`--primary: #2563EB`) strictly for active navigation, focus rings, and primary actions.
  - *Dark Mode (Toggleable)*: Deep slate canvas (`#0B1120`), elevated structural surfaces (`#111827` / `#1E293B`), subtle hairline borders (`#1F2937`), optically balanced light text (`#F1F5F9` / `#94A3B8`), and luminous blue accents (`#60A5FA`), wired cleanly via Tailwind v4 `@custom-variant dark` so every surface and code block maintains WCAG AA contrast.
  - *Semantic Indicators*: Green (`#16A34A`) for copy confirmation, Amber (`#D97706`) and Crimson (`#DC2626`) strictly paired with explicit text labels for usage tips and destructive command warnings.
- **Typography & Hierarchy**:
  - *Display & Navigation*: `Plus Jakarta Sans` (SemiBold/Bold) for crisp topic headers, section titles, and sidebar structure.
  - *Explanatory Prose*: `Public Sans` (Regular/Medium, 14px–15px, relaxed 1.6 line height) for effortless scannability by non-daily coders.
  - *Code & Tabular Counts*: `JetBrains Mono` with `tabular-nums` for commands, code snippets, keyboard shortcut hints, and item counters.
- **Component Styling & Layout**:
  - Desktop workspace layout: $264\text{px}$ fixed sidebar navigation + sticky top bar with contextual breadcrumb trail (`DevSheet / Python / Scikit-Learn`), global search, and compact action controls + centered readable content viewport ($960\text{px}$–$1120\text{px}$ max width).
  - Single-elevation flat surfaces with subtle 1px hairline borders; zero nested cards-within-cards, zero thick left accent stripes, and zero decorative pill badges around static metadata (rendered instead as clean unboxed text with `·` separators).
  - Responsive mobile drawer sidebar that stays well within mobile sticky-height limits.

### Interactive Feedback & Motion

- Sub-200ms hover and copy feedback transitions using compositor-only `opacity` and `transform` properties, respecting `prefers-reduced-motion`.
- Clear empty state when a search query matches zero commands, offering suggested terms (`commit`, `dataframe`, `chmod`, `train_test_split`) and a one-click reset button.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Structured Client-Side Knowledge Base (Zero Backend Required)**
  - *Chosen Approach*: Store all cheatsheet content in clean, strongly typed structured data modules compiled directly into the static bundle.
  - *Why*: Guarantees instant zero-latency search across all topics, 100% offline reliability, and effortless free hosting on **GitHub Pages** with no server or database maintenance.
  - *Alternatives Considered*: Loading markdown files dynamically at runtime or using a CMS/database (adds latency, network failure modes, and breaks simple static GitHub Pages deployment).

- **Decision 2: Python Core + Libraries Unified, with ML Frameworks as Explicit Expansions**
  - *Chosen Approach*: Present **Python** as one cohesive hub covering Core syntax, **Pandas**, **NumPy**, and **Requests** with quick section jump controls, and link **Scikit-Learn** and **TensorFlow** both as indented child tracks under Python in the sidebar and as prominent expansion cards inside the Python guide.
  - *Why*: Matches the natural mental model requested — general Python + everyday data/API libraries stay together for rapid lookup, while heavier ML workflows remain cleanly separated so beginners aren't overwhelmed.
  - *Alternatives Considered*: Merging TensorFlow and Scikit-Learn into one giant Python page (makes browsing noisy and prints poorly).

- **Decision 3: Relative Asset Base & Built-In GitHub Pages Publishing Workflow**
  - *Chosen Approach*: Configure Vite's build output with relative paths (`base: './'`), provide a ready-to-run GitHub Actions deployment workflow and repository README, and expose an in-app "Host on GitHub" reference modal.
  - *Why*: Prevents the most common GitHub Pages pitfall (blank page due to absolute `/assets/...` paths on `username.github.io/repo-name/` URLs) and lets the user deploy immediately after pushing to GitHub.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                        Static Cheatsheet Knowledge Base                 │
│  [Git]  [PowerShell]  [Linux Bash]  [Python: Core · Pandas · NumPy ·    │
│   Requests]  ──▶ Expansions: [Scikit-Learn]  [TensorFlow / Keras]       │
└───────────────────────────────────┬─────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         Application Shell & State                       │
│  activeTopicId │ searchQuery │ activeSubSection │ theme ('light'|'dark')│
│  isMobileNavOpen │ exportMenuOpen │ isHostModalOpen │ copiedCommandId   │
├──────────────────────┬──────────────────────────────────────────────────┤
│  Left Sidebar (264px)│               Main Content Column                │
│  ─────────────────── │  ┌────────────────────────────────────────────┐  │
│  • Brand Wordmark    │  │ Top Bar: Breadcrumb · Search · Actions     │  │
│  • Core Topics List  │  │ (Theme Toggle · Export MD · Print · GitHub)│  │
│  • Nested Python     │  ├────────────────────────────────────────────┤  │
│    Expansions:       │  │ View Router (Single-Page Static State):    │  │
│    └ Scikit-Learn    │  │  ├─ Search Results View (when query active)│  │
│    └ TensorFlow      │  │  └─ Topic View:                            │  │
│  • On-Page Section   │  │      • Plain-English Purpose Primer        │  │
│    Quick-Jump Links  │  │      • Sub-section Filter / Jump Bar       │  │
│                      │  │      • Command & Pattern Cards             │  │
│                      │  │        (Syntax + Explanation + Example +   │  │
│                      │  │         Caution Note + Copy Button)        │  │
│                      │  │      • Expansion Links (on Python topic)   │  │
│                      │  └────────────────────────────────────────────┘  │
└──────────────────────┴──────────────────────────────────────────────────┘
                                    │
                  ┌─────────────────┴─────────────────┐
                  ▼                                   ▼
   ┌─────────────────────────────┐     ┌─────────────────────────────┐
   │ Markdown Generator & Print  │     │ GitHub Pages Static Deploy  │
   │  • Current Topic .md export │     │  • Relative Vite base ('./')│
   │  • Full Handbook .md export │     │  • GitHub Actions workflow  │
   │  • Clean @media print rules │     │  • In-app Deploy Guide modal│
   └─────────────────────────────┘     └─────────────────────────────┘
```

### Data Model & State

- **Topic**: `{ id, title, shortTitle, group ('core' | 'expansion'), parentId?, summary, whenToUse, everydayAnalogy, sections[] }`
- **Section**: `{ id, title, subtitle, libraryName?, entries[] }`
- **CommandEntry**: `{ id, command, title, explanation, example?, caution?, keywords[] }`
- **UI State**: Persisted theme preference in `localStorage` (respecting system preference on first visit), active topic selection synced with URL hash (`#git`, `#python`, `#scikit-learn`, etc.) so direct links work cleanly on GitHub Pages without server-side routing rewrites.

### Interactive Component & State Mapping

- **Sidebar Navigation**: Clicking any core topic or nested Python expansion updates `activeTopicId`, updates the URL hash, clears active global search if needed, scrolls smoothly to top, and closes the mobile drawer on small viewports.
- **Global Search Input**: Typing updates `searchQuery` in real time, filtering across `command`, `title`, `explanation`, `example`, `libraryName`, and `keywords`. Pressing `/` or `Cmd/Ctrl + K` focuses the input; pressing `Escape` or clicking Clear resets the query and restores the active topic view.
- **Sub-Section Filter / Jump Controls**: On dense topics (especially **Python** with Core, Pandas, NumPy, and Requests), interactive segmented filter buttons allow viewing "All Sections" or focusing on a single library immediately.
- **Command Card Copy Handler**: Copies raw command/snippet text via `navigator.clipboard.writeText` (with safe fallback), sets `copiedCommandId` for 1.8s to show inline confirmation, and resets cleanly.
- **Export & Print Handlers**:
  - Markdown download compiles structured topic data into clean GFM headings, fenced code blocks, and descriptions, triggering a browser Blob download (`.md`).
  - Print action calls `window.print()` styled by dedicated `@media print` CSS rules.
  - "Host on GitHub" button toggles the interactive publishing guide modal with copyable Git/GitHub Pages commands and keyboard `Escape` dismissal.
