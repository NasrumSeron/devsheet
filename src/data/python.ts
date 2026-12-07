import { CheatsheetTopic } from '../types/cheatsheet';

export const pythonTopic: CheatsheetTopic = {
  id: 'python',
  title: 'Python & Common Libraries',
  shortTitle: 'Python',
  categoryLabel: 'Language & Data Toolkit',
  group: 'core',
  summary:
    'A readable, general-purpose programming language famous for clear English-like syntax and a massive ecosystem of ready-made libraries for spreadsheets (Pandas), fast math (NumPy), web APIs (Requests), and machine learning.',
  whenToUse:
    'Use Python to automate repetitive tasks, clean CSV or Excel datasets, call web APIs, build backend tools, or branch into specialized machine learning with Scikit-Learn and TensorFlow.',
  everydayAnalogy:
    'Python core is your clean everyday toolbox, while libraries like Pandas, NumPy, and Requests are specialized power attachments you snap on with a single "import" line.',
  sections: [
    {
      id: 'py-core',
      title: 'Core Python Fundamentals',
      libraryName: 'Core Python',
      purpose:
        'Essential building blocks you use in almost every Python script: collections, loops, functions, files, and clean string formatting.',
      entries: [
        {
          id: 'py-collections',
          title: 'Lists, dictionaries & sets',
          command:
            'fruits = ["apple", "banana"]          # Ordered list\nuser = {"name": "Sam", "role": "dev"} # Key-value lookup\nunique_ids = {101, 102, 103}          # No duplicates',
          explanation:
            'Lists hold ordered sequences, dictionaries map names (keys) to values like a contact card, and sets automatically remove duplicates.',
          keywords: ['list', 'dict', 'dictionary', 'set', 'collections', 'data'],
        },
        {
          id: 'py-fstring',
          title: 'Insert variables into text (f-strings)',
          command: 'price = 19.5\nprint(f"Total due: ${price:.2f}")',
          explanation:
            'Prefix a string with f to drop variables directly inside curly braces { }—".2f" formats numbers to 2 decimal places.',
          keywords: ['fstring', 'format', 'print', 'string', 'text'],
        },
        {
          id: 'py-comprehension',
          title: 'Transform & filter a list in one line',
          command: 'prices = [10, 25, 40]\ndiscounted = [p * 0.9 for p in prices if p > 15]',
          explanation:
            'A list comprehension builds a new list by transforming and optionally filtering items from an existing list cleanly.',
          keywords: ['list comprehension', 'loop', 'filter', 'for', 'map'],
        },
        {
          id: 'py-function',
          title: 'Define a reusable function',
          command:
            'def greet(name: str, formal: bool = False) -> str:\n    prefix = "Hello" if formal else "Hi"\n    return f"{prefix}, {name}!"',
          explanation:
            'Packages reusable logic under a clear name with optional default values so you do not repeat the same code.',
          keywords: ['def', 'function', 'return', 'parameter', 'default'],
        },
        {
          id: 'py-file-io',
          title: 'Safely read and write files',
          command:
            'with open("notes.txt", "r", encoding="utf-8") as f:\n    text = f.read()\n\nwith open("out.txt", "w", encoding="utf-8") as f:\n    f.write("Saved cleanly\\n")',
          explanation:
            'The "with" block automatically closes the file when finished, even if an error happens halfway through.',
          keywords: ['open', 'file', 'read', 'write', 'with', 'io'],
        },
        {
          id: 'py-venv',
          title: 'Create an isolated virtual environment & install packages',
          command:
            'python -m venv .venv\nsource .venv/bin/activate      # macOS / Linux\n.venv\\Scripts\\Activate.ps1     # Windows PowerShell\npip install pandas numpy requests',
          explanation:
            'Keeps each project’s installed libraries isolated in its own folder so different projects never conflict over package versions.',
          example: 'pip freeze > requirements.txt',
          keywords: ['venv', 'pip', 'install', 'virtual environment', 'packages'],
        },
      ],
    },
    {
      id: 'py-pandas',
      title: 'Pandas — Tables & Spreadsheets',
      libraryName: 'Pandas',
      purpose:
        'Like programmable Excel inside Python: load CSV or Excel spreadsheets into a DataFrame table to filter rows, clean blanks, and summarize numbers in seconds.',
      entries: [
        {
          id: 'pd-read-inspect',
          title: 'Load a CSV and inspect the table',
          command:
            'import pandas as pd\n\ndf = pd.read_csv("sales.csv")\ndf.head(5)       # First 5 rows\ndf.info()        # Column names, types, missing counts\ndf.describe()    # Summary stats (mean, min, max)',
          explanation:
            'Reads spreadsheet data into a DataFrame (df) and gives you an instant sanity check of columns, types, and averages.',
          example: 'df = pd.read_excel("report.xlsx", sheet_name="Q1")',
          keywords: ['pandas', 'csv', 'excel', 'dataframe', 'read_csv', 'head', 'info'],
        },
        {
          id: 'pd-filter-select',
          title: 'Select columns and filter rows',
          command:
            'subset = df[["region", "revenue"]]\nhigh_sales = df[(df["revenue"] > 1000) & (df["region"] == "West")]',
          explanation:
            'Picks specific columns by name or filters rows matching multiple rules (use & for AND, | for OR, with parentheses around each condition).',
          example: 'df.loc[0:4, ["region", "revenue"]]   # Slice by label',
          keywords: ['pandas', 'filter', 'select', 'columns', 'loc', 'iloc', 'rows'],
        },
        {
          id: 'pd-clean',
          title: 'Handle missing values & duplicates',
          command:
            'df = df.dropna(subset=["email"])\ndf["discount"] = df["discount"].fillna(0)\ndf = df.drop_duplicates()',
          explanation:
            'Drops rows missing critical fields, fills empty numbers with safe defaults, and removes repeated duplicate rows.',
          keywords: ['pandas', 'clean', 'dropna', 'fillna', 'missing', 'null', 'nan'],
        },
        {
          id: 'pd-groupby',
          title: 'Group and summarize (like a Pivot Table)',
          command:
            'summary = (\n    df.groupby("region")["revenue"]\n    .agg(["count", "mean", "sum"])\n    .sort_values("sum", ascending=False)\n)',
          explanation:
            'Splits rows by category (like Region) and computes totals, counts, and averages—identical to an Excel Pivot Table.',
          keywords: ['pandas', 'groupby', 'pivot', 'aggregate', 'sum', 'mean', 'sort'],
        },
        {
          id: 'pd-export',
          title: 'Add a calculated column & export to CSV',
          command:
            'df["net_profit"] = df["revenue"] - df["cost"]\ndf.to_csv("cleaned_sales.csv", index=False)',
          explanation:
            'Creates a new column using fast row-by-row math and saves the finished table without writing an extra row-number column.',
          keywords: ['pandas', 'to_csv', 'export', 'save', 'column', 'calculate'],
        },
      ],
    },
    {
      id: 'py-numpy',
      title: 'NumPy — Fast Numbers & Arrays',
      libraryName: 'NumPy',
      purpose:
        'Python’s high-speed math engine for numerical arrays, matrices, and statistics—also the foundation underneath Pandas, Scikit-Learn, and TensorFlow.',
      entries: [
        {
          id: 'np-create',
          title: 'Create numeric arrays & ranges',
          command:
            'import numpy as np\n\narr = np.array([10, 20, 30, 40])\nzeros = np.zeros((3, 4))          # 3x4 grid of 0s\nsteps = np.linspace(0, 1, 5)      # 5 evenly spaced points',
          explanation:
            'Creates compact numeric arrays that run orders of magnitude faster than plain Python lists for heavy math.',
          keywords: ['numpy', 'array', 'zeros', 'linspace', 'arange', 'matrix'],
        },
        {
          id: 'np-math-stats',
          title: 'Vectorized math & quick statistics',
          command:
            'scaled = arr * 1.15\nprint(arr.mean(), arr.std(), np.median(arr))\nprint(arr.min(), arr.max(), arr.sum())',
          explanation:
            'Applies math to every number at once without writing a for-loop, and computes core statistics in a single call.',
          keywords: ['numpy', 'mean', 'std', 'median', 'math', 'statistics', 'vectorized'],
        },
        {
          id: 'np-shape-slice',
          title: 'Inspect shape, reshape & filter by condition',
          command:
            'grid = np.arange(12).reshape(3, 4)\nprint(grid.shape)          # (3, 4)\nfirst_col = grid[:, 0]     # All rows, column 0\nabove_five = grid[grid > 5]',
          explanation:
            'Changes a flat list of numbers into a 2D table (rows x columns) and slices or filters elements using clean bracket notation.',
          keywords: ['numpy', 'reshape', 'shape', 'slice', 'index', 'mask'],
        },
        {
          id: 'np-random',
          title: 'Generate reproducible random numbers',
          command:
            'rng = np.random.default_rng(seed=42)\nsamples = rng.normal(loc=0, scale=1, size=100)',
          explanation:
            'Creates random samples for simulations or testing while locking the seed so you get the exact same numbers every run.',
          keywords: ['numpy', 'random', 'seed', 'normal', 'simulation'],
        },
      ],
    },
    {
      id: 'py-requests',
      title: 'Requests — Web Pages & REST APIs',
      libraryName: 'Requests',
      purpose:
        'The simplest way in Python to talk to websites and REST APIs—fetch JSON data, send form/JSON payloads, and handle timeouts cleanly.',
      entries: [
        {
          id: 'req-get',
          title: 'Fetch JSON data with query parameters',
          command:
            'import requests\n\nres = requests.get(\n    "https://api.github.com/search/repositories",\n    params={"q": "python", "per_page": 5},\n    timeout=10,\n)\nres.raise_for_status()\ndata = res.json()',
          explanation:
            'Sends a GET request with URL parameters, checks for HTTP errors (404/500), and converts the JSON response straight into a Python dictionary.',
          keywords: ['requests', 'get', 'api', 'json', 'params', 'http'],
        },
        {
          id: 'req-post',
          title: 'Send JSON data with POST & headers',
          command:
            'headers = {"Authorization": "Bearer YOUR_TOKEN"}\npayload = {"title": "Weekly Report", "done": False}\n\nres = requests.post(\n    "https://api.example.com/tasks",\n    json=payload,\n    headers=headers,\n    timeout=10,\n)\nprint(res.status_code, res.json())',
          explanation:
            'Sends structured JSON to an API endpoint with authentication headers. Passing json=... automatically sets the Content-Type header.',
          keywords: ['requests', 'post', 'headers', 'auth', 'bearer', 'payload', 'json'],
        },
        {
          id: 'req-session',
          title: 'Handle network errors & reuse connections',
          command:
            'with requests.Session() as session:\n    session.headers.update({"User-Agent": "DevSheet-App"})\n    try:\n        r = session.get("https://api.github.com/zen", timeout=5)\n        r.raise_for_status()\n        print(r.text)\n    except requests.RequestException as err:\n        print("Request failed:", err)',
          explanation:
            'A Session shares headers and keeps connections warm across multiple calls, while try/except prevents timeouts from crashing your script.',
          keywords: ['requests', 'session', 'error', 'timeout', 'exception', 'retry'],
        },
      ],
    },
  ],
};
