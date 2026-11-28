# ParamedicsLab

A standalone website for free EMS study guides, practice tests, and interactive cases. The current source includes EMT fundamentals, trauma, OB/GYN, pediatrics, BLS, ACLS, PALS, and neonatal resuscitation.

## Run locally

Install Node.js and run the following from the folder containing `build.mjs`. The build uses Node's standard library and needs no package installation.

```sh
node build.mjs
python3 -m http.server 4173 --directory dist
```

Open <http://localhost:4173>. Run `node build.mjs` again after editing the source.

## Edit the site

| File | What it controls |
|---|---|
| `src/content.mjs` | EMT fundamentals and the original mixed practice test |
| `src/expanded-content.mjs` | Trauma, OB/GYN, pediatrics, BLS, ACLS, PALS, and neonatal resuscitation guides, quizzes, and cases |
| `src/player.js` | Quiz and scenario interactions |
| `src/site.css` | Layout and styles |
| `build.mjs` | Page templates, navigation, search catalog, sitemap, and robots.txt |

To edit a lesson, find its title in the relevant content file. Retain its existing slug if the URL is already in use. Each question stores its choices, correct answer, and rationale. Quiz answer positions use zero-based indexes: 0 is the first choice, 1 is the second, and 2 is the third. Each case presents three stages and reveals feedback before the next finding.

## Publish with Cloudflare Pages

Create a separate GitHub repository named `paramedicslab` and add the extracted source files and folders at its root. A private GitHub repository can deploy to a publicly accessible website. In Cloudflare, create a **Pages** project using Git integration and select only this repository.

| Setting | Value |
|---|---|
| Production branch | `main` |
| Framework preset | None |
| Root directory | Repository root |
| Build command | `node build.mjs` |
| Build output directory | `dist` |
| Production environment variable | `PARAMEDICSLAB_ORIGIN` set to the site's public HTTPS address |

Use the actual `pages.dev` address for the first deployment if the custom domain is pending. After the custom domain works, change `PARAMEDICSLAB_ORIGIN` to `https://paramedicslab.com` and deploy again. This setting controls canonical URLs and the sitemap. Keep only one address as your public canonical address.

Add the domain from the Pages project's **Custom domains** tab. For the root domain `paramedicslab.com`, add it as a Cloudflare zone and use Namecheap's **Custom DNS** setting to enter the Cloudflare-assigned nameservers. Confirm the homepage, a guide, and a quiz on the public address before submitting `/sitemap.xml` in Google Search Console.

After this setup, push content changes to `main` to trigger a new production deployment. Changes on another branch can be reviewed in a preview deployment before merging.

- [GitHub repository setup](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository)
- [Cloudflare Pages Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/)
- [Cloudflare Pages custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)

## Publish with Cloudflare Workers Builds

If the dashboard lists a Worker named `paramedicslab`, use the checked-in Wrangler configuration. It generates and serves the HTML as static assets. The configuration works from the repository root and from `ParamedicsLab-GitHub`.

| Workers Builds setting | Value |
|---|---|
| Root directory | Existing setting, either repository root or `ParamedicsLab-GitHub` |
| Build command | Leave blank (Wrangler runs the build) |
| Deploy command | `npx wrangler deploy` |
| Preview command | Keep Cloudflare's default |

Workers Builds defaults canonical URLs and the sitemap to `https://paramedicslab.com`. A custom `PARAMEDICSLAB_ORIGIN` build variable takes precedence.

## Send a post for publishing

Draft it in Pages, Word, Google Docs, or Apple Notes. Use a title, a short summary, and headings. Put each image where it belongs in the draft and add a caption or a short description of what the reader should see. Include source links for clinical claims. Send the Word document or a shareable Google Docs link, or send the Notes text or Markdown and original images. State whether the post should be prepared for review or published.

The website keeps post order in `src/posts.mjs`. It supports headings, paragraphs, and inline image blocks with alt text and optional captions. Add post image files to `src/post-images/` and reference their filenames in image blocks. The build adds posts to the Posts index, site search, and sitemap.
