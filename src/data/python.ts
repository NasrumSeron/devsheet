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
          alternatives: [
            {
              "command": "fruits = list()",
              "note": "empty list"
            },
            {
              "command": "user = dict(name=\"Sam\", role=\"dev\")",
              "note": "dict from keyword arguments"
            },
            {
              "command": "user.get(\"age\", 0)",
              "note": "read a key with a default instead of an error"
            }
          ],
          level: 'beginner',
          title: 'Lists, dictionaries & sets',
          command:
            'fruits = ["apple", "banana"]          # Ordered list\nuser = {"name": "Sam", "role": "dev"} # Key-value lookup\nunique_ids = {101, 102, 103}          # No duplicates',
          explanation:
            'Lists hold ordered sequences, dictionaries map names (keys) to values like a contact card, and sets automatically remove duplicates.',
          keywords: ['list', 'dict', 'dictionary', 'set', 'collections', 'data'],
        },
        {
          id: 'py-fstring',
          alternatives: [
            {
              "command": "print(\"Total due: ${:.2f}\".format(price))",
              "note": "older .format() style"
            },
            {
              "command": "print(f\"{price=}\")",
              "note": "debug print: shows price=19.5"
            }
          ],
          level: 'beginner',
          title: 'Insert variables into text (f-strings)',
          command: 'price = 19.5\nprint(f"Total due: ${price:.2f}")',
          explanation:
            'Prefix a string with f to drop variables directly inside curly braces { }—".2f" formats numbers to 2 decimal places.',
          keywords: ['fstring', 'format', 'print', 'string', 'text'],
        },
        {
          id: 'py-comprehension',
          alternatives: [
            {
              "command": "discounted = []\nfor p in prices:\n    if p > 15:\n        discounted.append(p * 0.9)",
              "note": "the same as a normal loop"
            },
            {
              "command": "squares = {n: n * n for n in range(5)}",
              "note": "dict comprehension"
            }
          ],
          level: 'beginner',
          title: 'Transform & filter a list in one line',
          command: 'prices = [10, 25, 40]\ndiscounted = [p * 0.9 for p in prices if p > 15]',
          explanation:
            'A list comprehension builds a new list by transforming and optionally filtering items from an existing list cleanly.',
          keywords: ['list comprehension', 'loop', 'filter', 'for', 'map'],
        },
        {
          id: 'py-function',
          alternatives: [
            {
              "command": "double = lambda x: x * 2",
              "note": "tiny one-line function"
            },
            {
              "command": "def total(*nums): return sum(nums)",
              "note": "any number of arguments"
            }
          ],
          level: 'beginner',
          title: 'Define a reusable function',
          command:
            'def greet(name: str, formal: bool = False) -> str:\n    prefix = "Hello" if formal else "Hi"\n    return f"{prefix}, {name}!"',
          explanation:
            'Packages reusable logic under a clear name with optional default values so you do not repeat the same code.',
          keywords: ['def', 'function', 'return', 'parameter', 'default'],
        },
        {
          id: 'py-file-io',
          alternatives: [
            {
              "command": "from pathlib import Path\ntext = Path(\"notes.txt\").read_text(encoding=\"utf-8\")",
              "note": "pathlib one-liner"
            },
            {
              "command": "Path(\"out.txt\").write_text(\"Saved\\n\", encoding=\"utf-8\")",
              "note": "write in one line"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Safely read and write files',
          command:
            'with open("notes.txt", "r", encoding="utf-8") as f:\n    text = f.read()\n\nwith open("out.txt", "w", encoding="utf-8") as f:\n    f.write("Saved cleanly\\n")',
          explanation:
            'The "with" block automatically closes the file when finished, even if an error happens halfway through.',
          keywords: ['open', 'file', 'read', 'write', 'with', 'io'],
        },
        {
          id: 'py-venv',
          alternatives: [
            {
              "command": "py -m venv .venv",
              "note": "Windows Python launcher"
            },
            {
              "command": ".venv\\Scripts\\activate.bat",
              "note": "activate in CMD"
            },
            {
              "command": "pip install -r requirements.txt",
              "note": "install a project's saved list"
            },
            {
              "command": "deactivate",
              "note": "leave the venv"
            }
          ],
          risk: 'changes',
          level: 'beginner',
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
      "id": "py-everyday",
      "title": "Everyday Python Patterns",
      "libraryName": "Core Python",
      "purpose": "Errors, scripts, paths, JSON, loops, classes, debugging and tests: the patterns you'll write every week.",
      "entries": [
        {
          "id": "py-try-except",
          "title": "Handle errors without crashing",
          "command": "try:\n    value = int(user_input)\nexcept ValueError:\n    print(\"Please enter a number\")\nelse:\n    print(\"Got\", value)\nfinally:\n    print(\"Always runs\")",
          "explanation": "Catch only the error you expect. A bare except: hides real bugs.",
          "alternatives": [
            {
              "command": "raise ValueError(\"age must be positive\")",
              "note": "raise your own error"
            }
          ],
          "level": "beginner",
          "keywords": [
            "try",
            "except",
            "error",
            "exception",
            "raise"
          ]
        },
        {
          "id": "py-main",
          "title": "Make a file runnable as a script",
          "command": "def main() -> None:\n    print(\"Running\")\n\nif __name__ == \"__main__\":\n    main()",
          "explanation": "The code under the if runs only when you run the file directly, not when another file imports it.",
          "alternatives": [
            {
              "command": "python -m mypackage.tool",
              "note": "run a module inside a package"
            }
          ],
          "level": "beginner",
          "keywords": [
            "main",
            "__name__",
            "script",
            "entry point"
          ]
        },
        {
          "id": "py-pathlib",
          "title": "Work with paths that run on Windows and Linux",
          "command": "from pathlib import Path\n\ndata_dir = Path(\"data\")\nfor csv in data_dir.glob(\"*.csv\"):\n    print(csv.name, csv.stat().st_size)\n(data_dir / \"out\").mkdir(parents=True, exist_ok=True)",
          "explanation": "Path joins with / and handles Windows backslashes for you.",
          "alternatives": [
            {
              "command": "import os\nos.path.join(\"data\", \"out\")",
              "note": "older os.path style"
            },
            {
              "command": "Path(__file__).parent",
              "note": "folder this script lives in"
            }
          ],
          "level": "beginner",
          "keywords": [
            "path",
            "pathlib",
            "glob",
            "folder",
            "os.path"
          ]
        },
        {
          "id": "py-json",
          "title": "Read and write JSON",
          "command": "import json\n\nwith open(\"config.json\", encoding=\"utf-8\") as f:\n    cfg = json.load(f)\n\nwith open(\"config.json\", \"w\", encoding=\"utf-8\") as f:\n    json.dump(cfg, f, indent=2)",
          "explanation": "json.load/dump work with files; json.loads/dumps work with strings.",
          "alternatives": [
            {
              "command": "json.dumps(cfg, indent=2)",
              "note": "to a string, e.g. for printing"
            }
          ],
          "level": "beginner",
          "keywords": [
            "json",
            "load",
            "dump",
            "config"
          ]
        },
        {
          "id": "py-loops",
          "title": "Loop with an index or over two lists",
          "command": "for i, name in enumerate(names, start=1):\n    print(i, name)\n\nfor name, score in zip(names, scores):\n    print(name, score)",
          "explanation": "enumerate gives a counter without range(len(...)). zip walks two lists side by side.",
          "alternatives": [
            {
              "command": "for key, value in user.items():",
              "note": "loop over a dict"
            },
            {
              "command": "sorted(users, key=lambda u: u[\"age\"], reverse=True)",
              "note": "sort by a field"
            }
          ],
          "level": "beginner",
          "keywords": [
            "enumerate",
            "zip",
            "loop",
            "for",
            "sorted",
            "items"
          ]
        },
        {
          "id": "py-dataclass",
          "title": "Group related data in a class",
          "command": "from dataclasses import dataclass\n\n@dataclass\nclass Patient:\n    name: str\n    age: int\n    active: bool = True\n\np = Patient(\"Ali\", 34)\nprint(p)",
          "explanation": "dataclass writes __init__ and a readable print for you. Good for records you pass around.",
          "alternatives": [
            {
              "command": "class Patient:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age",
              "note": "plain class, written by hand"
            }
          ],
          "level": "next",
          "keywords": [
            "class",
            "dataclass",
            "object",
            "oop",
            "record"
          ]
        },
        {
          "id": "py-debug",
          "title": "Pause and inspect while the code runs",
          "command": "breakpoint()",
          "explanation": "Stops at that line. Type a variable name to see it, n = next line, c = continue, q = quit.",
          "alternatives": [
            {
              "command": "print(f\"{total=}\")",
              "note": "quick debug print"
            },
            {
              "command": "python -m pdb script.py",
              "note": "start the whole script in the debugger"
            }
          ],
          "level": "beginner",
          "keywords": [
            "debug",
            "breakpoint",
            "pdb",
            "inspect"
          ]
        },
        {
          "id": "py-logging",
          "title": "Log instead of print",
          "command": "import logging\n\nlogging.basicConfig(level=logging.INFO, format=\"%(asctime)s %(levelname)s %(message)s\")\nlog = logging.getLogger(__name__)\nlog.info(\"Loaded %d rows\", 120)",
          "explanation": "Logs carry time and level, and you can turn DEBUG noise on or off without deleting lines.",
          "level": "next",
          "keywords": [
            "logging",
            "log",
            "print",
            "debug"
          ]
        },
        {
          "id": "py-argparse",
          "title": "Accept command-line arguments",
          "command": "import argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument(\"file\")\nparser.add_argument(\"--limit\", type=int, default=10)\nargs = parser.parse_args()\nprint(args.file, args.limit)",
          "explanation": "Run as python tool.py data.csv --limit 5. You get --help for free.",
          "alternatives": [
            {
              "command": "import sys\nprint(sys.argv[1:])",
              "note": "raw list of arguments"
            }
          ],
          "level": "next",
          "keywords": [
            "argparse",
            "arguments",
            "cli",
            "sys.argv"
          ]
        },
        {
          "id": "py-pytest",
          "title": "Write and run a test",
          "command": "# test_math.py\nfrom mymath import add\n\ndef test_add():\n    assert add(2, 3) == 5",
          "explanation": "Name files test_*.py and functions test_*. Run pytest in the project folder.",
          "example": "pytest -q   # quiet summary; pytest -x stops at the first failure",
          "alternatives": [
            {
              "command": "pytest -k add",
              "note": "run only tests with 'add' in the name"
            },
            {
              "command": "python -m pytest",
              "note": "same, using this venv's Python"
            }
          ],
          "level": "next",
          "keywords": [
            "test",
            "pytest",
            "assert",
            "tdd"
          ]
        }
      ]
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
          alternatives: [
            {
              "command": "df = pd.read_excel(\"sales.xlsx\", sheet_name=\"2026\")",
              "note": "Excel (needs openpyxl)"
            },
            {
              "command": "df.shape",
              "note": "(rows, columns)"
            },
            {
              "command": "df.sample(5)",
              "note": "5 random rows"
            }
          ],
          level: 'beginner',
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
          alternatives: [
            {
              "command": "df.query(\"revenue > 1000 and region == 'West'\")",
              "note": "same filter as readable text"
            },
            {
              "command": "df.loc[df[\"revenue\"] > 1000, [\"region\", \"revenue\"]]",
              "note": "rows AND columns in one step"
            },
            {
              "command": "df.iloc[0:5, 0:2]",
              "note": "by position: first 5 rows, first 2 columns"
            }
          ],
          level: 'beginner',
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
          alternatives: [
            {
              "command": "df.isna().sum()",
              "note": "count missing values per column first"
            },
            {
              "command": "df[\"price\"] = pd.to_numeric(df[\"price\"], errors=\"coerce\")",
              "note": "text to numbers; bad values become NaN"
            }
          ],
          level: 'beginner',
          title: 'Handle missing values & duplicates',
          command:
            'df = df.dropna(subset=["email"])\ndf["discount"] = df["discount"].fillna(0)\ndf = df.drop_duplicates()',
          explanation:
            'Drops rows missing critical fields, fills empty numbers with safe defaults, and removes repeated duplicate rows.',
          keywords: ['pandas', 'clean', 'dropna', 'fillna', 'missing', 'null', 'nan'],
        },
        {
          id: 'pd-groupby',
          alternatives: [
            {
              "command": "pd.pivot_table(df, values=\"revenue\", index=\"region\", aggfunc=\"sum\")",
              "note": "Excel-style pivot"
            },
            {
              "command": "df[\"region\"].value_counts()",
              "note": "just count rows per value"
            }
          ],
          level: 'next',
          title: 'Group and summarize (like a Pivot Table)',
          command:
            'summary = (\n    df.groupby("region")["revenue"]\n    .agg(["count", "mean", "sum"])\n    .sort_values("sum", ascending=False)\n)',
          explanation:
            'Splits rows by category (like Region) and computes totals, counts, and averages—identical to an Excel Pivot Table.',
          keywords: ['pandas', 'groupby', 'pivot', 'aggregate', 'sum', 'mean', 'sort'],
        },
        {
          id: 'pd-export',
          alternatives: [
            {
              "command": "df.to_excel(\"out.xlsx\", index=False)",
              "note": "Excel (needs openpyxl)"
            },
            {
              "command": "df.to_parquet(\"out.parquet\")",
              "note": "fast, compact, keeps types (needs pyarrow)"
            }
          ],
          risk: 'changes',
          level: 'beginner',
          title: 'Add a calculated column & export to CSV',
          command:
            'df["net_profit"] = df["revenue"] - df["cost"]\ndf.to_csv("cleaned_sales.csv", index=False)',
          explanation:
            'Creates a new column using fast row-by-row math and saves the finished table without writing an extra row-number column.',
          keywords: ['pandas', 'to_csv', 'export', 'save', 'column', 'calculate'],
        },
        {
          "id": "pd-merge",
          "title": "Join two tables on a shared column",
          "command": "merged = pd.merge(orders, customers, on=\"customer_id\", how=\"left\")",
          "explanation": "Like Excel VLOOKUP or SQL JOIN. how='left' keeps every order even if the customer is missing.",
          "alternatives": [
            {
              "command": "orders.merge(customers, on=\"customer_id\")",
              "note": "method form, inner join"
            },
            {
              "command": "pd.concat([jan, feb])",
              "note": "stack tables with the same columns"
            }
          ],
          "level": "next",
          "keywords": [
            "merge",
            "join",
            "vlookup",
            "concat",
            "combine"
          ]
        },
        {
          "id": "pd-dates",
          "title": "Work with dates",
          "command": "df[\"date\"] = pd.to_datetime(df[\"date\"])\ndf[\"month\"] = df[\"date\"].dt.month\nmonthly = df.resample(\"MS\", on=\"date\")[\"revenue\"].sum()",
          "explanation": "Convert text to real dates first; then .dt gives parts of the date and resample groups by period.",
          "alternatives": [
            {
              "command": "pd.read_csv(\"sales.csv\", parse_dates=[\"date\"])",
              "note": "convert while loading"
            }
          ],
          "level": "next",
          "keywords": [
            "date",
            "datetime",
            "to_datetime",
            "resample",
            "month"
          ]
        },
        {
          "id": "pd-apply",
          "title": "Make a new column with your own rule",
          "command": "df[\"band\"] = df[\"age\"].apply(lambda a: \"adult\" if a >= 18 else \"minor\")",
          "explanation": "Runs a function on each value. Fine for small data; for big data prefer vectorised options.",
          "alternatives": [
            {
              "command": "import numpy as np\ndf[\"band\"] = np.where(df[\"age\"] >= 18, \"adult\", \"minor\")",
              "note": "vectorised, much faster"
            },
            {
              "command": "df[\"region\"].map({\"W\": \"West\", \"E\": \"East\"})",
              "note": "replace values via a lookup (unmatched values become NaN; .replace() keeps them)"
            }
          ],
          "level": "next",
          "keywords": [
            "apply",
            "lambda",
            "map",
            "where",
            "column"
          ]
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
          alternatives: [
            {
              "command": "np.arange(0, 10, 2)",
              "note": "like range(): 0, 2, 4, 6, 8"
            },
            {
              "command": "np.ones((2, 3))",
              "note": "filled with 1s"
            }
          ],
          level: 'beginner',
          title: 'Create numeric arrays & ranges',
          command:
            'import numpy as np\n\narr = np.array([10, 20, 30, 40])\nzeros = np.zeros((3, 4))          # 3x4 grid of 0s\nsteps = np.linspace(0, 1, 5)      # 5 evenly spaced points',
          explanation:
            'Creates compact numeric arrays that run orders of magnitude faster than plain Python lists for heavy math.',
          keywords: ['numpy', 'array', 'zeros', 'linspace', 'arange', 'matrix'],
        },
        {
          id: 'np-math-stats',
          alternatives: [
            {
              "command": "np.mean(arr)",
              "note": "function form, same as arr.mean()"
            }
          ],
          level: 'beginner',
          title: 'Vectorized math & quick statistics',
          command:
            'scaled = arr * 1.15\nprint(arr.mean(), arr.std(), np.median(arr))\nprint(arr.min(), arr.max(), arr.sum())',
          explanation:
            'Applies math to every number at once without writing a for-loop, and computes core statistics in a single call.',
          keywords: ['numpy', 'mean', 'std', 'median', 'math', 'statistics', 'vectorized'],
        },
        {
          id: 'np-shape-slice',
          alternatives: [
            {
              "command": "grid.reshape(-1)",
              "note": "flatten (-1 = work it out)"
            },
            {
              "command": "grid.T",
              "note": "transpose rows and columns"
            }
          ],
          level: 'next',
          title: 'Inspect shape, reshape & filter by condition',
          command:
            'grid = np.arange(12).reshape(3, 4)\nprint(grid.shape)          # (3, 4)\nfirst_col = grid[:, 0]     # All rows, column 0\nabove_five = grid[grid > 5]',
          explanation:
            'Changes a flat list of numbers into a 2D table (rows x columns) and slices or filters elements using clean bracket notation.',
          keywords: ['numpy', 'reshape', 'shape', 'slice', 'index', 'mask'],
        },
        {
          id: 'np-random',
          alternatives: [
            {
              "command": "np.random.seed(42)",
              "note": "older global style; prefer default_rng"
            }
          ],
          level: 'next',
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
          alternatives: [
            {
              "command": "res = requests.get(url, params=params, timeout=10)\nif res.ok:\n    data = res.json()",
              "note": "check .ok instead of raising"
            }
          ],
          level: 'beginner',
          title: 'Fetch JSON data with query parameters',
          command:
            'import requests\n\nres = requests.get(\n    "https://api.github.com/search/repositories",\n    params={"q": "python", "per_page": 5},\n    timeout=10,\n)\nres.raise_for_status()\ndata = res.json()',
          explanation:
            'Sends a GET request with URL parameters, checks for HTTP errors (404/500), and converts the JSON response straight into a Python dictionary.',
          keywords: ['requests', 'get', 'api', 'json', 'params', 'http'],
        },
        {
          id: 'req-post',
          alternatives: [
            {
              "command": "import os\nheaders = {\"Authorization\": f\"Bearer {os.environ['API_TOKEN']}\"}",
              "note": "read the token from an environment variable; never hard-code it"
            }
          ],
          level: 'beginner',
          title: 'Send JSON data with POST & headers',
          command:
            'headers = {"Authorization": "Bearer YOUR_TOKEN"}\npayload = {"title": "Weekly Report", "done": False}\n\nres = requests.post(\n    "https://api.example.com/tasks",\n    json=payload,\n    headers=headers,\n    timeout=10,\n)\nprint(res.status_code, res.json())',
          explanation:
            'Sends structured JSON to an API endpoint with authentication headers. Passing json=... automatically sets the Content-Type header.',
          keywords: ['requests', 'post', 'headers', 'auth', 'bearer', 'payload', 'json'],
        },
        {
          id: 'req-session',
          level: 'next',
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
