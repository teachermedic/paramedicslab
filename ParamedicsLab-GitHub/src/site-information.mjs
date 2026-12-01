const issues = 'https://github.com/teachermedic/paramedicslab/issues';
const report = issues+'/new';
const stroke = '/study-guides/neurologic-emergencies/';

const wrap = (heading, title, description, content) =>
  '<div class="wrap inner"><article class="quiz-column">'+heading(title,description)+content+'</article></div>';

async function buildEducatorsPage({page,heading,educatorsURL}){
  const instructors = 'Assign an EMS case, run a classroom discussion, and debrief how learners changed their working impression.';
  await page(educatorsURL,'EMS Instructor Resources and Classroom Cases',instructors,
    wrap(heading,'EMS Instructor Resources',instructors,`
      <section class="article-section">
        <h2>Stroke screening and handoff</h2>
        <p>In 20 minutes, learners practice spotting a deficit, separating last known well from discovery time, and deciding what the receiving team needs to hear.</p>
        <ol class="study-list">
          <li><strong>Individual attempt · 5 minutes.</strong> Assign the sudden imbalance case. Ask learners to record their findings and timeline before sharing answers.</li>
          <li><strong>Team discussion · 7 minutes.</strong> In teams of six, compare the sudden imbalance and wake-up cases. Give each learner one part of the screen to explain. Ask which result would change the urgency of the call.</li>
          <li><strong>Debrief · 8 minutes.</strong> Ask each team for a 20-second notification. Have the class distinguish an observed baseline from a time of discovery. Advanced learners can score the imbalance case with NIHSS and explain how its score relates to the findings they would report.</li>
        </ol>
        <p class="activity-links"><a class="button primary" href="${stroke}#practice-befast">Assign the BE FAST simulation</a><a class="button secondary" href="${stroke}#practice-nihss">Assign NIHSS practice</a></p>
      </section>
      <section class="article-section">
        <h2>Debrief questions</h2>
        <ul class="study-list">
          <li>What was the last observed baseline? Who witnessed it?</li>
          <li>Which exam finding changed your working impression? Which finding was easy to overvalue?</li>
          <li>What would you report if the findings improved during transport?</li>
        </ul>
        <p>Have students cite the scenario findings and compare their proposed actions with your local stroke protocol.</p>
      </section>
      <section class="article-section">
        <h2>Other activities to assign</h2>
        <ul class="study-list">
          <li><a href="/study-tools/ecg/">ECG rhythm practice</a> Have students describe rate, regularity, and QRS width before naming a rhythm.</li>
          <li><a href="/case-lab/shortness-of-breath/">Shortness-of-breath case</a> Ask groups to explain which reassessment finding changed their next action.</li>
        </ul>
      </section>`));
}

export async function buildSiteInformation({page,heading,educatorsURL}){
  if (educatorsURL) await buildEducatorsPage({page,heading,educatorsURL});

  const contact = 'Report a broken link, share an idea, or flag a question or guide for editorial review.';
  await page('/contact/','Contact and Corrections',contact,
    wrap(heading,'Contact and Corrections',contact,`
      <section class="article-section">
        <h2>Report a correction</h2>
        <p>Include the page URL, the question or heading, and a source if available. GitHub reports are public. Leave out patient details, student records, and other private information.</p>
        <p><a class="button primary" href="${report}">Report an issue on GitHub</a></p>
      </section>
      <section class="article-section">
        <h2>How corrections are handled</h2>
        <p>Reports help the editor check wording, answer explanations, and references. When a clinical page receives a substantive editorial review, its review date should reflect that review. Published references identify the guidance used.</p>
        <p><a href="${issues}">View existing reports</a></p>
      </section>`));

  const privacy = 'How ParamedicsLab delivers its study tools, uses site analytics, and handles public feedback.';
  await page('/privacy/','Privacy Policy',privacy,
    wrap(heading,'Privacy Policy',privacy,`
      <section class="article-section">
        <h2>Study tools</h2>
        <p>Visitors can read guides and use practice tests without creating a ParamedicsLab account. Practice test and simulation responses are processed in the browser. Search terms are included in the search page URL.</p>
      </section>
      <section class="article-section">
        <h2>Hosting and site analytics</h2>
        <p>Cloudflare delivers the site and processes technical request information such as IP addresses as part of that service. Cloudflare Web Analytics helps measure visits and site performance. Read <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare’s privacy policy</a> for information about its services.</p>
      </section>
      <section class="article-section">
        <h2>Public feedback</h2>
        <p>The <a href="/contact/">corrections page</a> links to GitHub. Reports submitted there are public and subject to <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub’s privacy statement</a>. Keep patient information and private records out of reports.</p>
      </section>`));
}
