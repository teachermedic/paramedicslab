# ParamedicsLab

**Study for the exam. Think through the call.**

[ParamedicsLab](https://paramedicslab.com/) is an EMS education site for EMT, Advanced EMT, and paramedic students and providers. It connects exam preparation with the decisions EMS clinicians make in the field, from the first assessment through reassessment and handoff.

## Explore the site

- [Study guides](https://paramedicslab.com/study-guides/) explain clinical topics and include worked examples, references, and questions with answers you can reveal after making your own decision.
- [Practice tests](https://paramedicslab.com/practice-tests/) offer level-specific questions with explanations of the answers.
- [Cases and simulations](https://paramedicslab.com/case-lab/) let learners work through changing patient findings and decide what to do next. The [ECG Lab](https://paramedicslab.com/study-tools/ecg/) offers rhythm interpretation practice.
- [Articles](https://paramedicslab.com/posts/) cover EMS topics, study skills, and lessons from the classroom and the field.

## About the creator

**Eric McCullough, Paramedic, M.Ed.** has 23 years of EMS experience and has taught EMT, Advanced EMT, and paramedic students for 15 years. He works as an EMS instructor, preceptor, and field paramedic. [Read more about Eric](https://paramedicslab.com/about/#eric-mccullough).

## How it’s built

The site uses **HTML** for page structure, **CSS** for layout and styling, and **JavaScript** for the build, search, practice tests, and simulations. **Node.js** generates the static site, and some content is stored in **JSON**. GitHub hosts the source, and Cloudflare Workers Builds publishes the site from the `main` branch.

To preview the site locally, run these commands from the repository root with Node.js and Python 3 installed.

```sh
node build.mjs
python3 -m http.server 4173 --bind 127.0.0.1 --directory ParamedicsLab-GitHub/dist
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173).

## Contact and corrections

Use the [Contact and Corrections page](https://paramedicslab.com/contact/) to suggest a topic, report a broken link, or flag a clinical reference for review.

ParamedicsLab is for education. For patient care, follow your local protocols, scope of practice, and medical direction.
