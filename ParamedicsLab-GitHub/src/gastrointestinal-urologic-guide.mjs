const aaaReport = 'https://doi.org/10.21980/J8B07B';
const ulcerReport = 'https://doi.org/10.7759/cureus.16164';
const stoneReport = 'https://doi.org/10.7759/cureus.76999';

export const gastrointestinalUrologicGuide = {
  slug: 'gastrointestinal-urologic-emergencies',
  title: 'Gastrointestinal and Urologic Emergencies: An Interactive Study Guide',
  searchTitle: 'Gastrointestinal & Urologic Emergencies | EMS Study Guide',
  subtitle: 'Work four unfolding calls involving GI bleeding, possible aortic rupture, urinary obstruction, and missed dialysis. Compare EMT, Advanced EMT, and paramedic decisions as the findings change.',
  metaDescription: 'Practice EMS assessment of abdominal pain, GI bleeding, ruptured AAA, kidney stones, urinary sepsis, and missed dialysis with four interactive cases.',
  category: 'Medical Emergencies',
  group: 'medical-emergencies',
  icon: 'clipboard',
  time: '20 min read + practice',
  practice: 'emt-practice-test',
  scenario: 'postpartum-bleeding',
  refs: [
    ['https://nasemso.org/wp-content/uploads/National-Model-EMS-Clinical-Guidelines_2022.pdf', 'NASEMSO National Model EMS Clinical Guidelines, version 3'],
    ['https://pubmed.ncbi.nlm.nih.gov/33929377/', 'American College of Gastroenterology guideline on upper GI and ulcer bleeding'],
    ['https://www.ahajournals.org/doi/10.1161/CIR.0000000000001106', 'ACC/AHA guideline for aortic disease'],
    ['https://www.ahajournals.org/doi/10.1161/CIR.0000000000001309', 'ACC/AHA/ACEP/NAEMSP/SCAI guideline for acute coronary syndromes'],
    ['https://uroweb.org/guidelines/urolithiasis/chapter/guidelines', 'European Association of Urology guideline on urinary stones'],
    ['https://www.ukkidney.org/health-professionals/guidelines/treatment-acute-hyperkalaemia-adults-0', 'UK Kidney Association guideline on acute hyperkalaemia in adults'],
    ['https://www.rch.org.au/clinicalguide/guideline_index/Vomiting/', 'Royal Children’s Hospital clinical guideline on vomiting']
  ],
  sections: [
    ['Make the first decision before naming the diagnosis', [
      ['p', '“Abdominal pain” is a dispatch category. On arrival, find out whether the patient can protect their airway and maintain perfusion. If they fainted, are newly confused, or have cool skin and a weak pulse, assign someone to repeat vitals while you prepare to move. A reassuring first blood pressure can coexist with early shock. Compare readings with mental status, skin, and pulse quality.'],
      ['ol', [
        ['Get the timeline.', 'Ask what the patient was doing when symptoms began, how quickly they peaked, where they started, and where they moved. Use SAMPLE and OPQRST to check anticoagulants, prior bleeds, aneurysm history, abdominal surgery, pregnancy possibility, last dialysis, and baseline urine output when relevant.'],
        ['Examine what changes your plan.', 'Look for distention, scars, visible bleeding, or devices. Use gentle palpation as appropriate to identify tenderness or guarding. If hemorrhage or a vascular emergency is a concern, prioritize movement, serial perfusion checks, and an early alert over a prolonged abdominal exam.'],
        ['Name what you will check again.', 'Repeat the primary assessment after movement, vomiting, medication, or a fluid intervention. A patient can report less pain while their alertness, pulse quality, and blood pressure deteriorate.']
      ]],
      ['callout', 'Work each call in sequence. Say your next action out loud before opening the reasoning. The EMS calls are teaching scenarios. The published clinical images come from separate patients. Procedures, medications, and destinations depend on local authorization and protocol.']
    ]],
    ['Case 1 — Black stool, then blood in the emesis basin', [
      ['p', 'A 67-year-old taking apixaban describes two black, sticky stools and nearly fainting on the way to the bathroom. They are pale and answer appropriately. Pulse 108, BP 118/76, RR 22. You have an eight-minute carry to the ambulance.'],
      ['reveal', ['Decision 1 — Start the carry or ask them to stand for orthostatic vitals?', 'Prepare a supported move. Black tarry stool, near-syncope, tachycardia, and pallor raise concern for GI hemorrhage and reduced perfusion. A standing challenge adds fall risk and would not change the need for transport. Ask what the stool looked like, when it began, and when the last anticoagulant dose was taken.']],
      ['unfold', ['Decision 2 — Open the update at the ambulance', [
        ['p', 'They vomit bright red blood, become drowsy, and answer only when spoken to loudly. Pulse 126, BP 92/58, with a weak radial pulse. Your partner is reaching for the IV kit.'],
        ['reveal', ['What do you ask your partner to do first?', 'Have suction ready and address airway protection and ventilation immediately. Position as tolerated to help drainage and suction visible emesis. If ventilation is inadequate, assist it while preparing for further contamination. Have the other responder confirm the perfusion trend and expedite transport. Vascular access can proceed when it will not interrupt immediate airway care or delay departure.']]
      ]]],
      ['unfold', ['Decision 3 — Compare actions by certification level', [
        ['ul', [
          ['EMT.', 'Manage immediate airway threats, prepare for recurrent emesis, monitor ventilation and perfusion, prevent heat loss, and request ALS when indicated without delaying transport.'],
          ['Advanced EMT.', 'When practical, establish authorized vascular access en route. Follow the shock protocol and reassess perfusion and breathing after each intervention. Relay the trajectory and the most recent vital signs.'],
          ['Paramedic.', 'If basic airway management fails, weigh the risk of continued contamination against the hemodynamic risk of an advanced airway. If an endotracheal tube is placed, confirm and monitor it with waveform capnography. Use blood products when available and authorized by protocol.']
        ]],
        ['reveal', ['Practice the first line of your radio report', 'Suspected GI hemorrhage with active hematemesis and worsening shock in a 67-year-old taking apixaban. BP fell from 118/76 to 92/58, and they are newly drowsy. Give times, airway status, interventions and response, and ETA next.']]
      ]]],
      ['p', 'Melena describes black, tarry stool from digested blood, often from an upper GI source. Hematemesis may be bright red or look like coffee grounds. A brisk upper GI bleed can also produce red or maroon stool. Stool color helps describe the presentation and needs context from symptoms, medications, and perfusion.'],
      ['unfold', ['View the clinical endoscopy image', [
        ['figure', {
          file: 'gi-pyloric-channel-ulcer.webp', width: 986, height: 778,
          alt: 'Clinical endoscopy photo with a yellow arrow pointing to an ulcer in the pyloric channel.',
          caption: 'A yellow arrow points to a gastric ulcer in the channel leading out of the stomach. The image illustrates one potential upper GI bleeding source. Field decisions in the scenario are based on airway and perfusion findings.',
          credit: ['Ali et al., Cureus (2021), Figure 1', ulcerReport]
        }]
      ]]]
    ]],
    ['Case 2 — A presumed kidney stone with a dangerous trend', [
      ['p', 'A 74-year-old with hypertension says sudden left flank pain “feels like my last stone.” Their spouse saw them collapse for several seconds. They are pale and sweaty. Pulse 102, BP 130/78. The abdomen is mildly tender, and you do not feel a pulsatile mass.'],
      ['reveal', ['Decision 1 — What makes this time-sensitive before there is hypotension?', 'Abrupt back or flank pain plus witnessed syncope and poor skin signs in an older adult raises concern for a vascular emergency, including ruptured abdominal aortic aneurysm (AAA). A normal first pressure and lack of a palpable mass do not exclude it. Avoid repeated deep palpation. Start the movement and notification plan while obtaining another set of vitals.']],
      ['unfold', ['Decision 2 — Read the repeat findings after the move', [
        ['p', 'Pain falls from 9/10 to 4/10. The patient looks gray, asks the same question twice, and now has a weak radial pulse. Pulse 116, BP 98/62.'],
        ['reveal', ['Which trend should drive your report and destination decision?', 'The pressure, pulse quality, and mental status all worsened despite reported pain relief. EMTs identify the trend, expedite transport, and report the witnessed syncope. An Advanced EMT can obtain access en route as time, scope, and perfusion permit. A paramedic can coordinate protocol-directed shock resuscitation and an early vascular emergency alert. Follow local destination and medical control procedures for access to surgical care.']
        ]
      ]]],
      ['figure', {
        file: 'gi-ruptured-aaa-coronal.webp', width: 384, height: 384,
        alt: 'Coronal abdominal CT with a red arrow pointing to asymmetric enlargement of the left psoas region near a ruptured infrarenal aneurysm.',
        caption: 'In this published ruptured AAA case, the arrow marks asymmetric enlargement of the left psoas region associated with retroperitoneal bleeding. This is a hospital CT finding. A field assessment cannot rule out bleeding behind the abdominal cavity.',
        credit: ['Weber and Stobart-Gallagher, Journal of Education and Teaching in Emergency Medicine (2020), coronal CT panel', aaaReport]
      }],
      ['reveal', ['Change one finding — What if the pain were epigastric and began on the stairs?', 'New exertional upper abdominal pressure with sweating, nausea, or dyspnea can represent acute coronary syndrome. Obtain a 12-lead ECG when available and authorized, and continue evaluating instability. With pelvic pain, syncope, and possible pregnancy, ectopic pregnancy needs early consideration even with scant visible bleeding. Report the observed findings and the reason for concern.']]
    ]],
    ['Case 3 — Flank pain with fever and confusion', [
      ['p', 'A 49-year-old reports right flank pain into the groin, painful urination, and shaking chills. They have passed very little urine today. Temperature 39.2°C, pulse 124, RR 28, BP 104/66. They keep moving to find a comfortable position.'],
      ['reveal', ['Decision 1 — Does restlessness point to uncomplicated renal colic?', 'Restlessness is compatible with renal colic. Fever, rigors, tachypnea, and reduced urine output increase concern for infection and possible obstructed drainage. An infected obstructed kidney may need urgent hospital drainage. Report the combination of findings and any history of stones, recent procedures, or a single functioning kidney.']],
      ['unfold', ['Decision 2 — Open the transport update', [
        ['p', 'Five minutes into transport, the patient is confused about where they are. BP is 88/54, and the radial pulse is weak.'],
        ['reveal', ['How does your plan change across levels?', 'An EMT repeats the primary assessment, communicates the change, and alerts the receiving team to suspected sepsis with shock. An Advanced EMT can start authorized vascular access and protocol-directed fluid resuscitation, checking perfusion and lung findings after treatment. A paramedic considers vasopressor support for persistent hypotension when authorized and indicated by protocol. Give the times of onset and deterioration so the ED can act on the trend.']]
      ]]],
      ['figure', {
        file: 'gi-obstructing-ureteral-stone.webp', width: 1100, height: 829,
        alt: 'Axial pelvic CT with a red arrow marking a stone near the entrance to the bladder and a black arrow marking a nearby phlebolith.',
        caption: 'The red arrow identifies a 3 mm obstructing stone at the left ureter’s entrance to the bladder. This separate case illustrates why a small stone can still obstruct flow. The image alone does not establish infection.',
        credit: ['Khalid et al., Cureus (2025), Figure 2', stoneReport]
      }],
      ['reveal', ['Change one finding — What if the urine bag has been empty since a transfer?', 'Ask when the bag last drained and what baseline output looks like. Inspect for compression or kinks and confirm the bag is below the bladder. Keep the system closed and follow local scope for catheter care. New suprapubic pain, fever, confusion, or poor perfusion warrants escalation even when tubing position explains part of the story.']]
    ]],
    ['Case 4 — Missed dialysis, then a widening rhythm', [
      ['p', 'A 61-year-old missed hemodialysis after a ride fell through. They describe nausea, new weakness, and shortness of breath. RR 24 with basilar crackles, pulse 58, BP 108/62. A fistula is visible in the left forearm.'],
      ['reveal', ['Decision 1 — What information matters while your partner requests ALS?', 'Confirm the last completed session and why this one was missed. Ask about residual urine output, recent weight gain, dyspnea, and whether today’s symptoms are typical. Assess ventilation and perfusion serially. Protect the fistula arm from routine BP cuffs and vascular puncture. Report the crackles so the receiving crew can account for possible volume overload.']],
      ['unfold', ['Decision 2 — Open the monitor and perfusion update', [
        ['p', 'The patient is now slow to respond. Pulse 40, BP 84/50. The QRS is visibly wider than on the initial strip.'],
        ['reveal', ['What must an ALS crew consider alongside symptomatic bradycardia?', 'The timing and evolving conduction changes raise concern for hyperkalemia with cardiac toxicity. An Advanced EMT can reassess breathing and perfusion and establish authorized access away from the fistula when feasible. A paramedic can obtain a 12-lead, alert the receiving team, and give protocol-directed IV calcium when indicated. Calcium stabilizes the myocardium. Additional treatment may shift potassium temporarily, and urgent dialysis can remove it. ECG findings alone cannot measure serum potassium, and a normal ECG cannot exclude hyperkalemia.']]
      ]]],
      ['reveal', ['Change one finding — What if weakness began after completing dialysis?', 'Ask about ultrafiltration, symptoms during the session, and the last BP at the center. Check for access-site bleeding and treat active bleeding with focal direct pressure per protocol. Consider post-dialysis hypotension, dysrhythmia, and unrelated causes. Reassess glucose when indicated and ventilatory status, and report whether symptoms started before, during, or after dialysis.']]
    ]],
    ['Apply the same assessment to different patients', [
      ['ul', [
        ['Child with dark green emesis.', 'Ask the caregiver to describe the color and whether pain comes in waves. Dark green bilious vomiting raises concern for obstruction and warrants urgent evaluation. Check appearance and perfusion, including between painful episodes.'],
        ['Older adult with a quiet exam.', 'Ask what changed from baseline and who observed it. New confusion, syncope, poor intake, or progressive weakness can carry more urgency than the pain score. Recheck perfusion after movement.'],
        ['Reproductive potential with pain and presyncope.', 'Ask privately about pregnancy possibility, recent pregnancy, bleeding, and prior ectopic pregnancy where relevant. Internal hemorrhage can coexist with little visible bleeding. Prioritize serial perfusion and early notice.']
      ]],
      ['reveal', ['Handoff drill — Which details from any case belong in a 20-second alert?', 'Start with the time-sensitive concern and why. Give the defining symptoms, the first and latest vitals with times, the most important change in examination, and treatment and response. Close with a relevant modifier, such as the last anticoagulant dose, possible pregnancy, or last completed dialysis, and give your ETA.']]
    ]]
  ]
};
