# ParamedicsLab

ParamedicsLab provides EMS study guides, question banks, and case practice for EMT, Advanced EMT, and Paramedic learners. The public site is [paramedicslab.com](https://paramedicslab.com/). GitHub holds the source and Cloudflare Workers Builds publishes the site from `main`.

## Create questions locally

Run this from the repository root with Node.js 22 or newer.

```sh
node ParamedicsLab-GitHub/tools/question-workshop.mjs
```

Open [http://127.0.0.1:4174](http://127.0.0.1:4174) in your browser. The workshop runs on your own computer, needs no sign-in, and saves its draft in that browser. Stop it with **Ctrl+C** in the terminal.

1. Download the CSV template. Open it in Excel, Google Sheets, Numbers, or another spreadsheet editor.
2. Use one row per question. Enter `single` for one correct answer, `multiple` for select-all, or `order` for actions that must be sequenced.
3. For an unfolding call, give consecutive rows the same scenario name and add the new findings to each step. Students answer each step before advancing.
4. Paste the sheet with its headers or import a CSV or TSV file. Add a bank title, description, and study level, then preview it.
5. Download the validated bank as JSON once it has 30–80 questions. Each scenario step counts as one question. Keep the original spreadsheet for future editing.

To attach media, enter the exact filenames in the optional image and audio columns, add image descriptions, and select the original files in the workshop to preview them.

See the [column reference](ParamedicsLab-GitHub/src/question-banks/README.md) for answer syntax and examples.

## Publish a bank

1. Put the exported JSON in [`ParamedicsLab-GitHub/src/question-banks/`](ParamedicsLab-GitHub/src/question-banks/). Keep the filename and URL name when updating a bank you created with the workshop. Put any referenced media in a subfolder beside the JSON named for the bank’s URL name.
2. Commit the JSON on a GitHub branch and open a pull request. You can upload the file through GitHub or commit it from a local checkout.
3. After the pull request merges, Cloudflare builds the site. The bank appears in Practice Tests under its study level, as well as in site search and the sitemap.

Only the finished banks are published. The workshop, spreadsheet template, and drafts stay local. Use fictional scenarios and review clinical content before publishing.

## Preview the site locally

From the repository root, run:

```sh
node build.mjs
python3 -m http.server 4173 --bind 127.0.0.1 --directory ParamedicsLab-GitHub/dist
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). See the [site source guide](ParamedicsLab-GitHub/README.md) for content and hosting details.
