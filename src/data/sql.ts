import { CheatsheetTopic } from '../types/cheatsheet';

export const sqlTopic: CheatsheetTopic = {
  "id": "sql",
  "title": "SQL Basics",
  "shortTitle": "SQL",
  "categoryLabel": "Databases & Queries",
  "group": "core",
  "summary": "SQL is the language for asking questions of relational databases (PostgreSQL, MySQL, SQLite, SQL Server). The core statements are the same everywhere; small details differ by database.",
  "whenToUse": "Use SQL to pull, filter, join and summarise data that lives in a database, from app tables to hospital or research datasets, before analysing it in Python.",
  "everydayAnalogy": "Tables are spreadsheets with strict columns. SELECT is choosing columns, WHERE is filtering rows, JOIN is a VLOOKUP between sheets, and GROUP BY is a pivot table.",
  "sections": [
    {
      "id": "sql-query",
      "title": "Reading Data",
      "purpose": "Pick columns, filter, sort and limit rows.",
      "entries": [
        {
          "id": "sql-select",
          "title": "Select columns and filter rows",
          "command": "SELECT name, age\nFROM patients\nWHERE age >= 18 AND city = 'Singapore';",
          "explanation": "Text goes in single quotes. End statements with ;.",
          "alternatives": [
            {
              "command": "SELECT * FROM patients;",
              "note": "all columns (fine for exploring, avoid in apps)"
            },
            {
              "command": "SELECT DISTINCT city FROM patients;",
              "note": "unique values only"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "select",
            "where",
            "filter",
            "columns",
            "distinct"
          ]
        },
        {
          "id": "sql-sort-limit",
          "title": "Sort and show only the top rows",
          "command": "SELECT name, score\nFROM results\nORDER BY score DESC\nLIMIT 10;",
          "explanation": "DESC = highest first. LIMIT works in PostgreSQL, MySQL and SQLite.",
          "alternatives": [
            {
              "command": "SELECT TOP 10 name, score FROM results ORDER BY score DESC;",
              "note": "SQL Server"
            },
            {
              "command": "... ORDER BY score DESC FETCH FIRST 10 ROWS ONLY;",
              "note": "standard SQL (PostgreSQL, Oracle 12c+)"
            },
            {
              "command": "... ORDER BY score DESC OFFSET 0 ROWS FETCH NEXT 10 ROWS ONLY;",
              "note": "SQL Server 2012+"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "order by",
            "limit",
            "top",
            "sort",
            "desc"
          ]
        },
        {
          "id": "sql-where-tools",
          "title": "Useful WHERE conditions",
          "command": "WHERE name LIKE 'A%'\n  AND city IN ('Singapore', 'Johor')\n  AND age BETWEEN 18 AND 65\n  AND email IS NOT NULL",
          "explanation": "LIKE 'A%' = starts with A (% = any text). Use IS NULL / IS NOT NULL; = NULL never matches.",
          "alternatives": [
            {
              "command": "WHERE LOWER(name) LIKE '%tan%'",
              "note": "case-insensitive contains"
            },
            {
              "command": "WHERE name ILIKE '%tan%'",
              "note": "PostgreSQL shortcut for the same"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "like",
            "in",
            "between",
            "null",
            "where"
          ]
        },
        {
          "id": "sql-null",
          "title": "Replace missing values",
          "command": "SELECT name, COALESCE(phone, 'none') AS phone\nFROM patients;",
          "explanation": "COALESCE returns the first value that isn't NULL. AS renames the column in the result.",
          "alternatives": [
            {
              "command": "IFNULL(phone, 'none')",
              "note": "MySQL / SQLite"
            },
            {
              "command": "ISNULL(phone, 'none')",
              "note": "SQL Server"
            }
          ],
          "risk": "safe",
          "level": "next",
          "keywords": [
            "null",
            "coalesce",
            "ifnull",
            "missing",
            "alias"
          ]
        }
      ]
    },
    {
      "id": "sql-combine",
      "title": "Summarising & Joining",
      "purpose": "Count, average and group rows; combine tables.",
      "entries": [
        {
          "id": "sql-group",
          "title": "Group and summarise (pivot table)",
          "command": "SELECT city, COUNT(*) AS patients, AVG(age) AS avg_age\nFROM patients\nGROUP BY city\nHAVING COUNT(*) > 10\nORDER BY patients DESC;",
          "explanation": "Every selected column must be in GROUP BY or inside a function like COUNT. HAVING filters groups; WHERE filters rows before grouping.",
          "alternatives": [
            {
              "command": "SELECT COUNT(DISTINCT city) FROM patients;",
              "note": "how many different cities"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "group by",
            "count",
            "avg",
            "sum",
            "having",
            "aggregate"
          ]
        },
        {
          "id": "sql-join",
          "title": "Join two tables",
          "command": "SELECT p.name, v.visit_date\nFROM patients AS p\nJOIN visits AS v ON v.patient_id = p.id;",
          "explanation": "JOIN (inner) keeps only patients with visits. p and v are short table aliases.",
          "alternatives": [
            {
              "command": "LEFT JOIN visits AS v ON v.patient_id = p.id",
              "note": "keep every patient, even with no visits (visit columns = NULL)"
            },
            {
              "command": "INNER JOIN ...",
              "note": "same as plain JOIN"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "join",
            "left join",
            "inner",
            "combine",
            "foreign key"
          ]
        },
        {
          "id": "sql-cte",
          "title": "Break a big query into steps (WITH)",
          "command": "WITH recent AS (\n  SELECT * FROM visits WHERE visit_date >= '2026-01-01'\n)\nSELECT patient_id, COUNT(*) FROM recent GROUP BY patient_id;",
          "explanation": "A CTE names a sub-result so the main query reads top to bottom.",
          "alternatives": [
            {
              "command": "SELECT ... FROM (SELECT ...) AS recent",
              "note": "subquery form, same result"
            }
          ],
          "risk": "safe",
          "level": "next",
          "keywords": [
            "with",
            "cte",
            "subquery",
            "step"
          ]
        }
      ]
    },
    {
      "id": "sql-change",
      "title": "Changing Data & Tables",
      "purpose": "Create tables and insert, update or delete rows, safely.",
      "entries": [
        {
          "id": "sql-create",
          "title": "Create a table (SQLite)",
          "command": "CREATE TABLE patients (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  age INTEGER,\n  email TEXT UNIQUE\n);",
          "explanation": "PRIMARY KEY uniquely identifies each row; in SQLite an INTEGER PRIMARY KEY fills itself in. NOT NULL and UNIQUE stop bad data at the door. Auto-numbering and text types differ by database: see the alternatives.",
          "alternatives": [
            {
              "command": "id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\nemail VARCHAR(255) UNIQUE",
              "note": "PostgreSQL version of the id and email lines"
            },
            {
              "command": "id INT AUTO_INCREMENT PRIMARY KEY,\nemail VARCHAR(255) UNIQUE",
              "note": "MySQL version"
            },
            {
              "command": "CREATE TABLE IF NOT EXISTS patients (...);",
              "note": "no error if it's already there"
            },
            {
              "command": "CREATE INDEX idx_patients_email ON patients(email);",
              "note": "speed up lookups on a column"
            }
          ],
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "create table",
            "primary key",
            "schema",
            "index"
          ]
        },
        {
          "id": "sql-insert",
          "title": "Add rows",
          "command": "INSERT INTO patients (name, age, email)\nVALUES ('Ali', 34, 'ali@example.com');",
          "explanation": "List the columns, then the values in the same order.",
          "alternatives": [
            {
              "command": "INSERT INTO patients (name, age) VALUES ('A', 1), ('B', 2);",
              "note": "several rows at once"
            }
          ],
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "insert",
            "add",
            "row",
            "values"
          ]
        },
        {
          "id": "sql-update-delete",
          "title": "Update or delete rows",
          "command": "UPDATE patients SET age = 35 WHERE id = 7;\nDELETE FROM patients WHERE id = 7;",
          "explanation": "WHERE decides which rows change. Run the same WHERE as a SELECT first to see what will be hit.",
          "caution": "Forgetting WHERE updates or deletes EVERY row. Wrap risky changes in BEGIN; ... then COMMIT; or ROLLBACK;.",
          "alternatives": [
            {
              "command": "BEGIN;\nDELETE FROM patients WHERE id = 7;\nROLLBACK;",
              "note": "try it, then undo (use COMMIT; to keep). SQL Server: BEGIN TRANSACTION;"
            }
          ],
          "risk": "destructive",
          "level": "beginner",
          "keywords": [
            "update",
            "delete",
            "where",
            "transaction",
            "rollback",
            "commit"
          ]
        }
      ]
    },
    {
      "id": "sql-tools",
      "title": "Using SQL from Tools & Python",
      "purpose": "Open a database file, look around, and query safely from Python.",
      "entries": [
        {
          "id": "sql-sqlite-cli",
          "title": "Explore a SQLite file",
          "command": "sqlite3 clinic.db\n.tables\n.schema patients\n.headers on\n.mode column",
          "explanation": "Dot commands belong to the sqlite3 tool, not SQL. .quit leaves.",
          "alternatives": [
            {
              "command": "psql -h localhost -U me mydb",
              "note": "PostgreSQL client; \\dt lists tables, \\d patients describes one"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "sqlite",
            "sqlite3",
            "tables",
            "schema",
            "psql"
          ]
        },
        {
          "id": "sql-python",
          "title": "Query safely from Python",
          "command": "import sqlite3\n\ncon = sqlite3.connect(\"clinic.db\")\nrows = con.execute(\n    \"SELECT name FROM patients WHERE city = ?\", (city,)\n).fetchall()\ncon.close()",
          "explanation": "The ? placeholder passes values separately from the SQL, which blocks SQL injection.",
          "caution": "Never build SQL with f-strings or + from user input (f\"... WHERE city = '{city}'\").",
          "alternatives": [
            {
              "command": "import pandas as pd\ndf = pd.read_sql(\"SELECT * FROM patients\", con)",
              "note": "straight into a DataFrame"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "python",
            "sqlite3",
            "injection",
            "placeholder",
            "pandas",
            "read_sql"
          ]
        }
      ]
    }
  ]
};
