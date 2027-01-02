export const acuteAbdomenPost = {
  slug:'the-acute-abdomen',
  categories: ['medical-emergencies','abdominal-emergencies'],
  title:'Acute Abdominal Pain in EMS: Assessment and Red Flags',
  summary:'Learn how to assess acute abdominal pain in EMS. Explore referred pain, common causes, and findings that can change transport urgency.',
  module:{
    version:1,
    intro:'The pain is better. Is the patient?',
    hook:'Your patient rated the pain an eight. Now it’s a four. Your partner says the patient looks worse. Which findings would settle that disagreement?',
    answer:'Both observations can be true. Compare mental status, skin, pulse quality and serial pressures. Ask what changed between assessments. A pain score describes one part of the encounter.',
    steps:[
      ['Dispatch sends you to a grocery store for indigestion. A 61-year-old is sitting against the freezer case. “It started while I was pushing the cart. I think I ate too fast.”','How would you ask what “it” means without suggesting an answer? What do you assess while the patient talks?'],
      ['“It feels like someone is pushing right here.” The patient points just below the sternum. The pressure started 20 minutes ago with nausea. The patient is pale and sweaty. Pulse 96, respirations 20, BP 126/78. The abdomen is soft.','Which serious causes are still possible? What would you ask your partner to do as you prepare to move?'],
      ['Paramedic extension — The initial 12-lead is nondiagnostic. During transport the pressure eases, but the patient feels faint. Pulse 112 and weak, BP 94/60.','What changes immediately? What would you repeat and what would you tell the receiving team?'],
      ['Debrief — The meal offered an explanation before you had a history. Exertional pressure and diaphoresis keep acute coronary syndrome in play. Consider serious abdominal causes as well. Reassess airway, breathing and perfusion immediately, support circulation per protocol, continue urgent transport and update the receiving team. Repeat the 12-lead during transport as feasible. The first tracing cannot exclude ischemia.'],
    ],
    questions:[
      {prompt:'Which question best clarifies the patient’s word “indigestion”?',options:['Was it the sandwich?','Tell me what you felt when this started.','Does it always burn?'],correct:1,why:'Let the patient describe the sensation before narrowing the interview.',review:'practice'},
      {prompt:'An older adult describes sudden abdominal pain into the back and nearly fainted. The abdomen feels soft. What carries the most weight?',options:['The abrupt onset and near-syncope','The lack of guarding','The most recent meal'],correct:0,why:'A soft abdomen cannot exclude serious internal bleeding. Assess perfusion and expedite transport.',review:'learn'},
      {prompt:'Which update best communicates the change in the grocery store case?',options:['Indigestion is improving','The abdomen remains soft','Pressure eased, but the patient feels faint and BP fell from 126/78 to 94/60'],correct:2,why:'The trend communicates deterioration even as the symptom improves.',review:'apply'},
      {prompt:'Paramedic reasoning — Why obtain a 12-lead for exertional upper abdominal pressure with sweating?',options:['To rule out abdominal bleeding','Upper abdominal pressure may represent myocardial ischemia','Every abdominal complaint indicates infarction'],correct:1,why:'An ischemic presentation can occur without reported chest pain.',review:'learn'},
      {prompt:'Paramedic reasoning — The initial ECG is nondiagnostic and the patient deteriorates. What is the best plan?',options:['Reassess immediate threats, support perfusion and repeat the ECG en route as feasible','Wait on scene for diagnostic ECG changes','Exclude ACS based on the first tracing'],correct:0,why:'Repeat tracings may capture evolving changes. Protect transport time and keep other causes of shock in consideration.',review:'practice'}
    ]
  },
  blocks:[
    {stage:'watch',type:'heading',text:'The Acute Abdomen'},
    {stage:'watch',type:'paragraph',text:'Pause at the first description of the patient. Which finding changes how quickly you move? What can you obtain during transport?'},
    {stage:'watch',type:'video',id:'BhB-Rx9hsfs',title:'The Acute Abdomen'},
    {stage:'watch',type:'reveal',prompt:'After watching, give a one-sentence summary without naming a diagnosis.',answer:'Try age, onset, location, associated symptoms and the most important perfusion finding. Explain what changed since your first assessment.'},
    {stage:'practice',type:'heading',text:'Change one finding'},
    {stage:'practice',type:'paragraph',text:'A 72-year-old has sudden abdominal pain radiating to the back. The abdomen is soft. Ask three questions before revealing the next finding.'},
    {stage:'practice',type:'reveal',prompt:'What could your questions uncover?',answer:'Ask what the patient was doing at onset, how quickly the pain peaked and whether they felt faint or lost consciousness. Ask about known aneurysm and anticoagulant use while arranging prompt transport.'},
    {stage:'practice',type:'reveal',prompt:'Now the patient says, “I almost passed out.” What changes?',answer:'Near-syncope increases concern for poor perfusion and possible internal hemorrhage, including a leaking or ruptured abdominal aortic aneurysm. Recheck mental status, skin, pulse and blood pressure. Expedite transport and give an early report per protocol.'},
    {stage:'practice',type:'heading',text:'Paramedic drill — Give the update'},
    {stage:'practice',type:'paragraph',text:'A different patient, age 58, has upper abdominal pressure and nausea. Initial BP 132/80, now 98/62. The patient is sweaty. The first ECG is nondiagnostic. ETA six minutes. Give a 15-second report aloud.'},
    {stage:'practice',type:'reveal',prompt:'Compare your report',answer:'“Medic 4, six minutes out with a 58-year-old with upper abdominal pressure and nausea. Diaphoretic. Pressure dropped from 132 over 80 to 98 over 62. Initial 12-lead nondiagnostic.” Reassess immediately. Repeat the ECG as feasible during transport and report new findings.'},
    {stage:'apply',type:'heading',text:'A stop at the grocery store — fictional case'},
    {stage:'evaluate',type:'heading',text:'What changed your decision?'},

    {type:'paragraph', text:'A sudden cramp in your midsection might feel like a minor inconvenience. On an EMS call, it can be the first piece of a high-stakes puzzle. Don’t write it off as “Taco Bell-itis” just yet.'},
    {type:'paragraph', text:'An acute abdomen is a clinical presentation that raises concern for a serious abdominal problem and calls for urgent evaluation. The pain can come on suddenly or build over hours. And what feels like a stomachache could come from an inflamed gallbladder, a ruptured abdominal aortic aneurysm, or even myocardial ischemia. Sounds fun, huh?'},
    {type:'paragraph', text:'Start with the primary assessment. Look for immediate threats and poor perfusion before you get drawn into naming the organ. A patient with upper abdominal pressure and sweating, for instance, may need a 12-lead ECG under your protocol even if they never say “chest pain.” For lower abdominal or pelvic pain, ask about the possibility of pregnancy. Ectopic pregnancy is one of the dangerous causes to keep in mind.'},

    {type:'heading', text:'The Ghost in the Machine: Why Your Shoulder Blade Might Signal a Gallbladder Problem'},
    {type:'paragraph', text:'The peritoneum is a thin membrane with two layers. The parietal layer lines the abdominal wall. Its somatic nerves can make pain sharp and easy to localize. The visceral layer covers many of the organs. Visceral pain tends to be harder to pinpoint, especially early on.'},
    {type:'paragraph', text:'Sensory signals from internal organs and other parts of the body can converge on the same spinal cord neurons. The brain can then perceive the pain somewhere away from its source. That’s referred pain. Gallbladder pain often starts in the right upper abdomen and may be felt near the right shoulder blade or upper back. Ask where it started and where the patient feels it now. That’s the region and radiation part of OPQRST.'},

    {type:'heading', text:'The Kidney Stone Dance and the Appendicitis Guard'},
    {type:'paragraph', text:'Watch what the patient does while you listen to what they say. Someone with renal colic may pace, shift positions, or writhe because they can’t get comfortable. The pain can come in waves and travel from the flank toward the groin. That’s the “kidney stone dance.”'},
    {type:'paragraph', text:'A patient with peritoneal irritation, which can develop with appendicitis, may lie very still because movement makes the pain worse. They might bend their knees for comfort. During the exam, guarding refers to abdominal muscle tightening. Involuntary guarding is a more concerning finding than the position the patient chooses. Use what you see to ask better questions. Neither pacing nor staying still establishes a diagnosis.'},

    {type:'heading', text:'Diverticulitis: What Fiber Has to Do With It'},
    {type:'paragraph', text:'This one hit home recently. A dear friend went through it, and let me tell you, it did NOT look fun.'},
    {type:'paragraph', text:'Picture the bumps on bubble wrap. That’s a way to visualize diverticula, which are small pouches that bulge out through weak spots in the colon wall. Having the pouches is called diverticulosis. When one or more become inflamed, that’s diverticulitis. A diet low in fiber and high in red meat may increase risk, but the exact causes are still being studied.'},
    {type:'paragraph', text:'Lower-left abdominal pain, fever, and a change in bowel habits can fit diverticulitis. In the field, pay attention to worsening pain, signs of peritoneal irritation, and changes in perfusion. Those findings matter even when a patient tells you this feels like an episode they’ve had before.'},

    {type:'heading', text:'The Liver’s Day Job and the Perils of Portal Pressure'},
    {type:'paragraph', text:'The liver does a lot more than process what comes out of the gut. Between meals, it helps keep blood glucose available by breaking down stored glycogen and making new glucose from substrates such as lactate, glycerol, and some amino acids. During prolonged fasting, the liver also makes ketones from fatty acids. The brain can use those ketones alongside glucose. The liver also makes many of the proteins involved in clotting.'},
    {type:'paragraph', text:'Now for the plumbing. The portal vein carries blood from the digestive tract to the liver. Cirrhosis increases resistance to flow through the liver, raising pressure in the portal system. Blood is diverted through alternate vessels, and veins in the lower esophagus can enlarge into esophageal varices. If a varix ruptures, the result can be a major upper GI bleed.'},
    {type:'paragraph', text:'Vomiting blood, black tarry stool, or near-syncope can tell you more about the urgency than the patient’s pain score. A patient with significant blood loss can develop hypovolemic shock even if abdominal pain is mild or absent. Keep checking perfusion and report what has changed since your first set of vitals.'},

    {type:'heading', text:'Beyond the Abdomen: When Symptoms Start Around Dialysis'},
    {type:'paragraph', text:'Dialysis disequilibrium syndrome is a rare neurologic complication that can occur during or soon after dialysis, particularly when someone is first starting hemodialysis. One explanation is that dialysis lowers blood urea faster than urea can leave the brain. The temporary osmotic gradient can draw water into brain tissue and cause cerebral edema.'},
    {type:'paragraph', text:'Nausea accompanied by headache, confusion, or a seizure around dialysis should broaden your assessment. Ask when the session began and ended, whether the patient recently started dialysis, and how their mental status differs from baseline. Keep other causes of altered mental status in view. The timing is a clue to pass on during handoff.'},

    {type:'heading',text:'Paramedic reasoning — When “indigestion” needs a 12-lead'},
    {type:'paragraph',text:'Ask the patient to point to the discomfort and describe what they were doing when it began. Upper abdominal pressure that starts with exertion and comes with nausea or sweating should raise concern for acute coronary syndrome (ACS), even if the patient denies chest pain. Obtain a 12-lead promptly when ACS is suspected and follow your local pathway.'},
    {type:'paragraph',text:'Time-stamp the tracing against symptoms. Was the pressure present when you acquired it? If the tracing is nondiagnostic and suspicion remains high, symptoms persist or the patient deteriorates, repeat the ECG and compare it with the first. Avoid delaying transport. Keep assessing for abdominal emergencies in parallel.'},
    {type:'reveal',prompt:'What if the patient describes sudden pain into the back and a near-faint?',answer:'In an older adult, consider a symptomatic or ruptured abdominal aortic aneurysm. A soft abdomen or a single reassuring pressure cannot settle that question. Reassess perfusion, support immediate threats, expedite transport and notify the receiving team according to local protocol.'},
    {type:'heading', text:'Beyond the Bellyache: What to Bring to Handoff'},
    {type:'paragraph', text:'A patient who can’t sit still, one who braces for every road bump, and one who barely mentions pain but looks pale are giving you different pieces of information. Listen to the story, explain your exam as you go, and reassess after any change in symptoms or condition.'},
    {type:'paragraph', text:'At handoff, say when the pain started, where it began and where it went, what you saw on exam, and what changed in the patient’s vital signs or mental status. That gives the receiving team a better place to start than “it’s probably just a stomachache.”'}
  ],
  related:['primary-assessment','sample-opqrst','emt-patient-reassessment','pregnancy-gynecologic-emergencies','paramedic-serial-12-lead-ecg'],
  refs:[
    ['https://www.nice.org.uk/guidance/ng156/chapter/Recommendations','NICE NG156 — Identifying symptomatic or ruptured abdominal aortic aneurysms'],
    ['https://professional.heart.org/en/-/media/PHD-Files/2/Science-News/2/2021/2021-Chest-Pain-Guideline-Slide-Set-PDF-102821.pdf','AHA/ACC chest pain guideline — Serial ECG recommendations'],
    ['https://www.aafp.org/afp/2023/0600/acute-abdominal-pain-adults','AAFP: Acute Abdominal Pain in Adults'],
    ['https://www.merckmanuals.com/professional/gastrointestinal-disorders/acute-abdomen-and-surgical-gastroenterology/acute-abdominal-pain','Merck Manual: Acute Abdominal Pain'],
    ['https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/gallbladder-and-bile-duct-disorders/acute-cholecystitis','Merck Manual: Acute Cholecystitis'],
    ['https://www.merckmanuals.com/en-ca/professional/genitourinary-disorders/urinary-calculi/urinary-calculi','Merck Manual: Urinary Calculi'],
    ['https://professional.heart.org/en/science-news/2021-guideline-for-the-evaluation-and-diagnosis-of-chest-pain/top-things-to-know','AHA/ACC: Evaluation and Diagnosis of Chest Pain'],
    ['https://www.niddk.nih.gov/health-information/digestive-diseases/diverticulosis-diverticulitis/symptoms-causes','NIDDK: Symptoms and Causes of Diverticular Disease'],
    ['https://pmc.ncbi.nlm.nih.gov/articles/PMC3946160/','Fasting: Molecular Mechanisms and Clinical Applications'],
    ['https://www.niddk.nih.gov/health-information/liver-disease/cirrhosis/definition-facts','NIDDK: Definition and Facts for Cirrhosis'],
    ['https://www.niddk.nih.gov/health-information/digestive-diseases/gastrointestinal-bleeding/symptoms-causes','NIDDK: Symptoms and Causes of GI Bleeding'],
    ['https://pmc.ncbi.nlm.nih.gov/articles/PMC6503314/','Dialysis Disequilibrium Syndrome Prevention and Management']
  ]
};
