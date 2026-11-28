# Publish a question bank

Start the [local Question Workshop](../../../README.md#create-questions-locally). Download its spreadsheet template, add a row per question or scenario step, and paste the completed sheet with the column headers or import a CSV.

| Column | What to enter |
| --- | --- |
| type | `single`, `multiple`, or `order` |
| prompt | The question students will read |
| choices | Two to eight choices separated by a vertical bar |
| answer | One letter for a single answer, comma-separated letters for multiple answers, or an ordered sequence such as `C>A>B` |
| rationale | The explanation shown after answering |
| scenario | The same name on consecutive rows for one unfolding call. Leave blank for standalone questions. |
| findings | The information shown before this scenario step |

Enter a title, a description, and the learner level in the workshop. Check the preview and download the bank as JSON. Upload that JSON into this folder on a GitHub branch and open a pull request so you can review the content before merging. The site build validates each file and adds it to Question Banks, search, and the sitemap automatically. The file name is the URL name shown in the workshop. Keep it when replacing a bank you published from the workshop.

Workshop drafts stay in the current browser. Save the original spreadsheet so you can edit or share the source. Use fictional scenarios and omit patient-identifying information. Review clinical content against current sources and applicable protocols before publishing.
