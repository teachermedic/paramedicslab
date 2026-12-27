export const scrollTitle = 'The Scroll';
export const scrollDescription = 'Doomscroll your way through EMS training. Work through short assessment prompts, images, an ECG, and a video.';

const cards = [
  {
    type:'Instructor prompt', title:'What made you change your mind?',
    text:'After your next scenario, name one finding that made you reconsider your first impression. What would you have done if you had missed it?'
  },
  {
    type:'Patient interview', title:'“I got dizzy.”',
    text:'At a grocery store, a patient sits down near the checkout and tells you, “I got dizzy.” You’ve begun your primary assessment. What would you ask to find out what “dizzy” means to them?',
    answer:'“Tell me what it felt like right before you sat down.” Give the patient room to describe it, then clarify whether they felt faint, off-balance, or as if the room were moving. Ask what they were doing when it began.'
  },
  {
    type:'Scene photo', title:'Name one thing the photo can’t tell you',
    image:{file:'ambulance-training-640.webp',alt:'Two EMS trainees reviewing a checklist beside a stretcher in an ambulance',width:640,height:427},
    text:'You’re reviewing the call before leaving the ambulance. What is one dispatch detail you can use to prepare, and one thing you still need to verify at the scene?',
    answer:'Use the reported complaint to choose what to bring. Confirm scene hazards, patient count, and the patient’s condition on arrival. If you heard the story secondhand, ask who actually saw what happened.',
    link:['/study-guides/scene-size-up/','Review EMS scene size-up']
  },
  {
    type:'History', title:'Get the story in the patient’s words',
    text:'Your partner asks, “The pain is sharp, right?” How could you ask about quality without suggesting an answer?',
    answer:'Try “What does the pain feel like?” If the patient struggles to describe it, offer examples after giving them a chance to answer in their own words.',
    link:['/study-guides/sample-opqrst/','See SAMPLE and OPQRST examples']
  },
  {
    type:'Video', title:'Anaphylaxis: Now what?',
    text:'Before you press play, name one change in a patient’s voice or breathing that would make you reassess the airway.',
    video:'VuoulC3pYZI',
    link:['/posts/anaphylaxis-emt-mini-lecture/','Open the anaphylaxis lesson and worksheet']
  },
  {
    type:'ECG', title:'Before you interpret the tracing',
    image:{file:'ecg-ptb-healthy.webp',alt:'Twelve labeled ECG leads on a millimetre grid',width:2160,height:1155,credit:'PhysioNet PTB Diagnostic ECG Database, patient104/s0306lre'},
    text:'What would you confirm before using the grid to estimate an interval?',
    answer:'Confirm paper speed and gain. Paper speed determines how much time each horizontal box represents. Gain determines how much voltage each vertical box represents. Check tracing quality before trusting your measurements.',
    link:['/study-tools/ecg/','Practice in the ECG Interpretation Lab']
  },
  {
    type:'Patient update', title:'Back at the grocery store',
    text:'The patient clarifies: “My vision went dark, like I was about to pass out.” A witness says the patient was already standing in line before sitting down. What does that add, and what would you check next?',
    answer:'The description suggests a near-fainting sensation. The witness helps establish the sequence, but you still need to clarify whether there was any loss of consciousness, what else the patient felt, and whether symptoms persist. Reassess responsiveness and perfusion and compare the current vital signs with your first set.'
  },
  {
    type:'Reassessment', title:'“I feel better now.” Prove it.',
    text:'Your patient says the dizziness has passed. What objective information would help you communicate whether their condition improved?',
    answer:'Compare repeat vital signs, mental status, skin findings, pulse quality, and any other relevant findings with your baseline. Note what the patient reports and what you observed, including when each changed.',
    link:['/study-guides/emt-patient-reassessment/','Review what to recheck and report']
  },
  {
    type:'Handoff', title:'Give the receiving team the sequence',
    text:'Build a one-sentence handoff using only what you know about the grocery store patient.',
    answer:'“While standing in a checkout line, the patient’s vision went dark and they felt like they might pass out, so they sat down.” Add verified assessment findings and vital sign trends when you have them.'
  },
  {
    type:'Case challenge', title:'Finish with a new call',
    text:'In Dizziness After a Fall, decide what you can confirm from the patient, what a bystander adds, and what changes when you reassess.',
    link:['/case-lab/dizziness-after-fall/','Work the Dizziness After a Fall case']
  }
];

export function scrollEdition(escape) {
  return `<section class="ems-scroll" aria-labelledby="scroll-edition-title">
    <header class="ems-scroll-edition"><h2 id="scroll-edition-title">Patient Assessment</h2>
      <p>Follow the grocery store patient through the interview, reassessment, and handoff.</p></header>
    ${cards.map(card=>`<article class="ems-scroll-card">
      <span class="tag">${escape(card.type)}</span>
      <h3>${escape(card.title)}</h3>
      ${card.image ? `<figure><img src="/assets/${escape(card.image.file)}" alt="${escape(card.image.alt)}" width="${card.image.width}" height="${card.image.height}" loading="lazy">${card.image.credit ? `<figcaption>${escape(card.image.credit)} · <a href="/assets/${escape(card.image.file)}">Open full size</a></figcaption>` : ''}</figure>` : ''}
      <p>${escape(card.text)}</p>
      ${card.video ? `<details><summary>Open video</summary><iframe src="https://www.youtube-nocookie.com/embed/${escape(card.video)}" title="Now What? — Anaphylaxis" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></details>` : ''}
      ${card.answer ? `<details><summary>Reveal the reasoning</summary><p>${escape(card.answer)}</p></details>` : ''}
      ${card.link ? `<a class="inline-link" href="${escape(card.link[0])}">${escape(card.link[1])}</a>` : ''}
    </article>`).join('')}
    <footer class="ems-scroll-edition"><h2>You’re caught up.</h2><a class="inline-link" href="/the-lab/">Back to The Lab</a></footer>
  </section>`;
}
