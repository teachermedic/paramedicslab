// First release and most recent editorial update. Use the actual dates when publishing or revising a page.
const publicationDates = {
  '/posts/anaphylaxis-ems-video/': ['2026-12-24', '2026-12-24'],
  '/study-guides/behavioral-health-emergencies/': ['2026-12-06', '2026-12-06'],
  '/posts/you-studied-why-didnt-your-score-improve/': ['2026-12-04', '2026-12-04'],
  '/posts/10-things-to-know-about-emt-school/': ['2026-11-28', '2026-11-28'],
  '/posts/anaphylaxis-emt-mini-lecture/': ['2026-11-28', '2026-12-02'],
  '/posts/ems-medication-math/': ['2026-11-29', '2026-12-02'],
  '/posts/testing-is-a-joke-until-it-isnt/': ['2026-11-29', '2026-11-29'],
  '/posts/acute-abdomen-ems-case/': [null, '2026-12-21'],
  '/posts/the-acute-abdomen/': ['2026-11-29', '2026-12-21'],
  '/study-guides/aemt-airway-and-ventilation/': ['2026-11-27', '2026-12-03'],
  '/study-guides/aha-acls-review/': ['2026-11-27', '2026-12-02'],
  '/study-guides/aha-bls-review/': ['2026-11-27', '2026-11-28'],
  '/study-guides/aha-pals-review/': ['2026-11-27', '2026-12-02'],
  '/study-guides/bleeding-and-shock/': ['2026-11-27', '2026-11-28'],
  '/study-guides/emt-cardiovascular-emergencies/': ['2026-11-30', '2026-11-30'],
  '/study-guides/emt-patient-reassessment/': ['2026-11-27', '2026-12-01'],
  '/study-guides/endocrine-hematologic-emergencies/': ['2026-12-01', '2026-12-02'],
  '/study-guides/gastrointestinal-urologic-emergencies/': ['2026-12-01', '2026-12-21'],
  '/study-guides/neonatal-resuscitation-review/': ['2026-11-27', '2026-12-02'],
  '/study-guides/neurologic-emergencies/': ['2026-11-30', '2026-11-30'],
  '/study-guides/out-of-hospital-birth/': ['2026-11-27', '2026-11-28'],
  '/study-guides/oxygenation-vs-ventilation/': ['2026-11-27', '2026-11-29'],
  '/study-guides/paramedic-serial-12-lead-ecg/': ['2026-11-27', '2026-11-29'],
  '/study-guides/paramedic-waveform-capnography/': ['2026-11-27', '2026-12-01'],
  '/study-guides/pediatric-assessment-triangle/': ['2026-11-27', '2026-11-28'],
  '/study-guides/pediatric-respiratory-and-shock/': ['2026-11-27', '2026-11-28'],
  '/study-guides/pregnancy-gynecologic-emergencies/': ['2026-11-27', '2026-11-28'],
  '/study-guides/primary-assessment/': ['2026-11-27', '2026-11-28'],
  '/study-guides/sample-opqrst/': ['2026-11-27', '2026-11-29'],
  '/study-guides/scene-size-up/': ['2026-11-27', '2026-11-28'],
  '/study-guides/trauma-primary-survey/': ['2026-11-27', '2026-11-28'],
};

export function articleDates(url) {
  const [datePublished, dateModified] = publicationDates[url] ?? [];
  return {datePublished: datePublished ?? undefined, dateModified};
}

const dateFormat = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC'
});
const wordsPerMinute = 200;

function dateItem(label, date) {
  return '<li>'+label+' <time datetime="'+date+'">'+dateFormat.format(new Date(date))+'</time></li>';
}

export function articleMetadata(url, html) {
  const words = html.replace(/<[^>]*>/g, ' ').replace(/&[a-z0-9#]+;/gi, ' ')
    .match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) ?? [];
  const minutes = Math.max(1, Math.ceil(words.length / wordsPerMinute));
  const {datePublished,dateModified} = articleDates(url);
  return '<ul class="article-meta">'+
    (datePublished ? dateItem('Published',datePublished) : '')+
    (dateModified ? dateItem('Updated',dateModified) : '')+
    '<li>About '+minutes+' min read</li></ul>';
}
