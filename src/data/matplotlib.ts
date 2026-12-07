import { CheatsheetTopic } from '../types/cheatsheet';

export const matplotlibTopic: CheatsheetTopic = {
  "id": "matplotlib",
  "title": "Matplotlib",
  "shortTitle": "Matplotlib",
  "categoryLabel": "Python Expansion · Charts & Plots",
  "group": "expansion",
  "parentId": "python",
  "summary": "Python's standard plotting library. Line, scatter, bar and histogram charts for exploring data and for reports and papers. Pandas and Seaborn draw with it underneath.",
  "whenToUse": "Use Matplotlib to look at your data before modelling, to plot training curves, and to save figures for slides, reports or papers.",
  "everydayAnalogy": "A Figure is the sheet of paper; each Axes is one chart drawn on it. You add lines, labels and a legend to the Axes, then save the paper.",
  "sections": [
    {
      "id": "mpl-basics",
      "title": "Basic Charts",
      "libraryName": "Matplotlib",
      "purpose": "The four charts you'll use most, with labels and saving.",
      "entries": [
        {
          "id": "mpl-line",
          "title": "Line chart with labels",
          "command": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(figsize=(8, 4))\nax.plot(days, temps, label=\"Temp\", marker=\"o\")\nax.set(title=\"Daily temperature\", xlabel=\"Day\", ylabel=\"°C\")\nax.legend()\nplt.show()",
          "explanation": "fig, ax = plt.subplots() is the recommended object style: you call methods on ax.",
          "alternatives": [
            {
              "command": "plt.plot(days, temps)\nplt.title(\"Daily temperature\")\nplt.show()",
              "note": "quick pyplot style, fine in notebooks"
            },
            {
              "command": "df.plot(x=\"day\", y=\"temp\")",
              "note": "straight from a pandas DataFrame"
            }
          ],
          "level": "beginner",
          "keywords": [
            "plot",
            "line",
            "chart",
            "subplots",
            "label",
            "legend"
          ]
        },
        {
          "id": "mpl-scatter-bar-hist",
          "title": "Scatter, bar and histogram",
          "command": "ax.scatter(height, weight, alpha=0.6)\nax.bar(regions, sales)\nax.hist(ages, bins=20)",
          "explanation": "Scatter shows the relationship between two numbers; bar compares categories; hist shows how one number is spread out.",
          "alternatives": [
            {
              "command": "ax.barh(regions, sales)",
              "note": "horizontal bars for long labels"
            },
            {
              "command": "df[\"age\"].hist(bins=20)",
              "note": "pandas shortcut"
            }
          ],
          "level": "beginner",
          "keywords": [
            "scatter",
            "bar",
            "histogram",
            "hist",
            "distribution"
          ]
        },
        {
          "id": "mpl-save",
          "title": "Save a figure for a report",
          "command": "fig.savefig(\"chart.png\", dpi=200, bbox_inches=\"tight\")",
          "explanation": "dpi sets sharpness; bbox_inches='tight' trims extra white space. Call it before plt.show().",
          "alternatives": [
            {
              "command": "fig.savefig(\"chart.svg\")",
              "note": "vector: sharp at any size"
            },
            {
              "command": "fig.savefig(\"chart.pdf\")",
              "note": "for LaTeX / papers"
            }
          ],
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "save",
            "savefig",
            "png",
            "svg",
            "dpi",
            "export"
          ]
        }
      ]
    },
    {
      "id": "mpl-layout",
      "title": "Layouts & Styling",
      "libraryName": "Matplotlib",
      "purpose": "Several charts in one figure, and readable styling.",
      "entries": [
        {
          "id": "mpl-subplots",
          "title": "Several charts in a grid",
          "command": "fig, axes = plt.subplots(1, 2, figsize=(10, 4))\naxes[0].plot(history[\"loss\"], label=\"train\")\naxes[0].plot(history[\"val_loss\"], label=\"val\")\naxes[0].legend()\naxes[1].hist(errors, bins=30)\nfig.tight_layout()",
          "explanation": "subplots(rows, cols) returns an array of Axes. tight_layout stops titles overlapping. The left chart is a typical training-curve plot.",
          "alternatives": [
            {
              "command": "fig, axes = plt.subplots(2, 2, sharex=True)",
              "note": "2x2 grid sharing the x axis"
            }
          ],
          "level": "next",
          "keywords": [
            "subplots",
            "grid",
            "multiple",
            "tight_layout",
            "training curve"
          ]
        },
        {
          "id": "mpl-style",
          "title": "Make charts readable",
          "command": "plt.style.use(\"seaborn-v0_8-whitegrid\")   # before creating the figure (Matplotlib 3.6+)\nfig, ax = plt.subplots()\nax.grid(alpha=0.3)\nax.set_xlim(0, 100)\nax.tick_params(axis=\"x\", rotation=45)",
          "explanation": "A style only affects figures made after it is set. Light grid, fixed axis range and rotated labels fix most messy charts. plt.style.available lists built-in styles.",
          "alternatives": [
            {
              "command": "ax.set_yscale(\"log\")",
              "note": "log scale for data spanning many orders of magnitude"
            }
          ],
          "level": "next",
          "keywords": [
            "style",
            "grid",
            "axis",
            "rotate",
            "ticks",
            "log scale"
          ]
        }
      ]
    }
  ]
};
