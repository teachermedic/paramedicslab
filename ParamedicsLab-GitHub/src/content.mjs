import {oxygenationVentilationGuide} from './oxygenation-ventilation-guide.mjs';
import {emtAssessment} from './emt-assessment.mjs';

export const standards = 'https://www.ems.gov/assets/EMS_Education_Standards_2021_Updated2_24_25forEO.pdf';
export const guidelines = 'https://www.ems.gov/assets/EMT_Instructional_Guidelines.pdf';
export const registry = 'https://www.nremt.org/Handbooks/Certification-Examinations/Examinations-Content';
export const guides = [
  emtAssessment,
  {
    slug:'sample-opqrst', title:'SAMPLE and OPQRST: EMT History-Taking With Examples', subtitle:'Start with the patient’s story, use SAMPLE and OPQRST to fill in the gaps, and turn what you learn into a clear handoff.', category:'Assessment', icon:'clipboard', time:'11 min read', practice:'primary-assessment', scenario:'shortness-of-breath', nextGuide:'emt-patient-reassessment',
    sections:[
      ['Start with the patient’s story', [
        ['p', 'These time-honored acronyms are critical in establishing the patient’s acute and chronic history. They answer important questions related to the current condition as well as their established medical history while keeping the immediate priority in view.'],
        ['p', 'Use these questions once immediate life threats have been assessed or while another crew member addresses them. Start with an open invitation, such as “Tell me what happened,” and use a mnemonic to fill in the gaps.']
      ]],
      ['SAMPLE gathers background', [
        ['ul', [
          ['S — Signs and symptoms.', 'Signs are findings you can observe or measure. Symptoms are what the patient reports experiencing.'],
          ['A — Allergies.', 'Ask about allergies to food or drugs.'],
          ['M — Medications.', 'Ask what prescription medications, over-the-counter medications, supplements, or illicit drugs the patient regularly takes.'],
          ['P — Past pertinent medical history.', 'Ask about diagnoses, similar episodes, and hospital stays that matter to this call.'],
          ['L — Last oral intake.', 'Ask what they last ate or drank and when.'],
          ['E — Events leading up to the illness or injury.', 'Ask what happened before the symptoms started and what the patient tried afterward.']
        ]],
        ['h3', 'Worked SAMPLE example: shortness of breath at home'],
        ['p', '“I got tight in the chest while cleaning the bathroom. My inhaler helped for a few minutes.” You hear wheezing and notice the patient pauses between phrases. Your partner is already assessing breathing while you take a focused history.'],
        ['ul', [
          ['S','The patient reports chest tightness and shortness of breath. You observe pauses in speech and hear wheezing.'],
          ['A','The patient reports hives after penicillin. The reaction is worth documenting along with the drug name.'],
          ['M','The patient uses an albuterol inhaler and reports taking two puffs about 15 minutes before arrival. Ask whether it helped and for how long.'],
          ['P','The patient reports asthma and an emergency department visit for similar symptoms last winter. Ask how this episode compares.'],
          ['L','The patient drank coffee about an hour ago.'],
          ['E','Symptoms began while cleaning the bathroom and briefly improved after using the inhaler. Ask what products were used and whether anyone else was exposed.']
        ]]
      ]],
      ['OPQRST describes a symptom', [
        ['ul', [
          ['O — Onset.', 'What was happening when the pain or discomfort began?'],
          ['P — Provocation.', 'What makes the pain or discomfort better or worse?'],
          ['Q — Quality.', 'Have the patient describe what the pain or discomfort feels like.'],
          ['R — Region and radiation.', 'Where is the pain or discomfort? Does it spread anywhere or stay in one place?'],
          ['S — Severity.', 'On a scale of 0 to 10, how would the patient rate the pain?'],
          ['T — Time.', 'When did it start? Has it been constant or intermittent? Has it changed?']
        ]],
        ['h3', 'Worked OPQRST example: chest pressure that comes back'],
        ['p', 'A patient tells you, “I thought it was indigestion. It went away, but then it came back.” Give them a moment to tell the story before filling in what’s missing.'],
        ['ul', [
          ['O','It started while carrying groceries upstairs.'],
          ['P','It eased with rest the first time. It returned while the patient was sitting.'],
          ['Q','“It feels like a heavy weight on my chest.”'],
          ['R','It began behind the sternum and spread into the left arm.'],
          ['S','The first episode was 4/10. The patient rates the current pressure 7/10.'],
          ['T','The first episode started at 14:10 and lasted five minutes. It returned at 14:30 and has continued since.']
        ]],
        ['p', 'A focused handoff could sound like this: “Substernal pressure started at 14:10 carrying groceries, resolved after five minutes of rest, then returned at 14:30 while seated. It radiates to the left arm and is now 7 out of 10.” Add your assessment findings and what changed as you reassess.']
      ]],
      ['Separate what you hear from what you observe','A patient telling you “I felt dizzy” gives a symptom. Seeing the patient sway as they stand gives an observation. In a practice handoff, state which information came from the patient, a witness, or your assessment.'],
      ['Turn the history into a timeline','Place the last known baseline, first symptom, changes in severity, and any interventions in order. “Found at 9:20” records a discovery time. Ask separately when the patient was last known to be normal and who observed that. A clear timeline is especially useful when a symptom came and went before arrival, or when the patient cannot answer for themselves.'],
      ['Use the answer to choose the next question','If the patient describes chest discomfort with walking, ask when it stops, whether it recurs at rest, and what they were doing on each occasion. Follow a vague description like “dizzy” with a request to explain what that meant to them. Did they feel as though they might faint, sense that the room was moving, or lose balance? Keep the exact wording if the distinction remains uncertain.'],
      ['Document uncertain or conflicting information','Ask the patient, a witness, and any available caregiver what each person actually observed. If one says there was a trip and another reports lightheadedness first, keep both accounts attributed. Avoid assuming that a medication on a list was taken that day. Record a pertinent negative only when you obtained it. This makes your handoff useful even when a definite explanation is unavailable.'],
      ['Practice with four calls', [
        ['p','Read each call and say your answer out loud before you open the dropdown. The answers give examples of what you could ask or report.'],
        ['h3','Dizziness after a fall'],
        ['p','A neighbor says, “She tripped on the rug.” The patient says, “I felt like I was going to pass out before I hit the floor.” You see a fresh scrape on her elbow.'],
        ['reveal',['Show answer: what would you ask and report?','Ask the neighbor what they actually saw. Ask the patient what she felt just before she fell and whether she remembers hitting the floor. Report the accounts separately: “Neighbor reports a trip over the rug. Patient reports feeling faint before the fall. Crew observed a fresh elbow abrasion.” Record any loss of consciousness as unknown until you establish it.']],
        ['h3','Slurred speech discovered after waking'],
        ['p','At 07:10, a spouse notices the patient’s speech is slurred at breakfast. The spouse last heard the patient speaking normally at 22:30 the previous evening. The patient cannot tell you when the speech changed.'],
        ['reveal',['Show answer: which times belong in the handoff?','Say, “Last known at usual baseline at 22:30 yesterday per spouse. Speech change was first noticed at 07:10 today. Exact onset is unknown.” Ask whether anyone saw or spoke with the patient between those times. Report the source of each time.']],
        ['h3','Abdominal pain that changes location'],
        ['p','A patient says, “I felt sick around lunchtime. It started around my belly button, but now it hurts lower down on the right.” They call it a 6 out of 10.'],
        ['reveal',['Show answer: what would you ask next?','Clarify what came first and when: “When did you first feel nauseated, and when did the pain start?” Ask when the pain shifted, what it feels like in the patient’s own words, and what makes it worse or better. Record the location at onset and the current location separately. The 6 out of 10 describes the pain now.']],
        ['h3','A medication list that doesn’t match today'],
        ['p','A patient who feels shaky has insulin on their medication list. They say, “I took my usual morning medicine.” Their daughter says the patient skipped breakfast.'],
        ['reveal',['Show answer: what is known and what still needs checking?','Ask which medicine they actually took, the dose, and the time. Ask when they last ate or drank, what their daughter saw, and whether they have checked their glucose. “Insulin is on the medication list” and “the patient took insulin this morning” are separate statements. Record the glucose as a measured finding if your crew obtains one.']]
      ]]
    ],
    refs:[
      ['https://nasemso.org/wp-content/uploads/National-Model-EMS-Clinical-Guidelines_2022.pdf','NASEMSO: National Model EMS Clinical Guidelines']
    ]
  },
  {
    slug:'scene-size-up', title:'EMT Scene Size-Up: From Dispatch to Patient Contact', subtitle:'Build a plan from the dispatch information, then update it when you see the hazards, patients, and access route for yourself.', category:'EMS Operations', icon:'map', time:'5 min read', practice:'scene-size-up', scenario:'dizziness-after-fall', nextGuide:'primary-assessment',
    sections:[
      ['Start at dispatch and update on arrival','Dispatch provides a working description. As you approach, compare it with what you see, hear, and learn from witnesses. A scene can change during care. Continue watching for traffic, moving machinery, violence, environmental hazards, and other risks.'],
      ['Confirm hazards, patient count, and resources','Can the crew approach safely? How many people may need care? What mechanism of injury or nature of illness is suggested? What additional resources could help? Communicate new information early, including a safe approach when relevant.'],
      ['Plan how you’ll get in and out','Think about how the team will enter, how the patient can be reached, and how the crew will move out. A blocked stairwell, crowded room, or difficult terrain can change the resources you request.'],
      ['Worked example','Dispatch describes one fall at a busy storefront. On arrival you see a person lying near the curb and another seated against a wall who says they were struck. The initial report has changed. Reassess hazards and patient count, and communicate the new information before committing both crew members to one patient.']
    ]
  },
  oxygenationVentilationGuide,
  {
    slug:'emt-patient-reassessment', title:'EMT Patient Reassessment: What to Recheck and Report', subtitle:'Use the initial assessment as a baseline, recognize changes, and explain the patient’s response to care during handoff.', category:'Assessment', icon:'repeat', time:'5 min read', practice:'primary-assessment', scenario:'dizziness-after-fall',
    sections:[
      ['Start with a baseline','Use the initial assessment as a baseline. Recheck the patient’s current condition, revisit concerns you identified earlier, and assess the response to anything the crew has done. The pattern over time can help another clinician understand why your priorities changed.'],
      ['Revisit the primary assessment when the patient changes','New confusion, less effective breathing, or other concerning changes call for a fresh look at immediate threats. Communicate the change to your partner using specific findings and a time when available.'],
      ['Report what changed and when','An example from a simulated call: “Initially answered in full sentences. Five minutes later, needed questions repeated and gave one-word answers.” The listener can understand the direction of change and decide what they need to confirm. If the complaint changes, use SAMPLE and OPQRST to update the history and put the new findings on the same timeline.'],
      ['Practice from both perspectives','Have one partner describe an initial finding. The other provides a new finding. Each explains what changed, what to check next, and how to communicate it without guessing the cause.'],
      ['EMS patient care report example', [
        ['p','In this fictional example, compare bedside observations with the bystander’s account. Chart when you saw each change. Attribute details you learned from someone else.'],
        ['reveal',['Reveal the reassessment entry','At 14:10, the patient answered questions in full sentences. At 14:15, EMS repeated questions before the patient responded, and responses were limited to single words. The patient’s spouse reported that the patient had been speaking normally before the call.']],
        ['p','The entry gives two observations and identifies the source of the baseline history. Add your actual vital signs, interventions, and timed reassessment findings in their respective fields.']
      ]]
    ]
  }
];
export const scenarios = [
  {slug:'shortness-of-breath', title:'Shortness of breath at home', summary:'Follow a breathing complaint as the patient’s ability to speak and respond changes.', category:'Airway & Breathing', guide:'oxygenation-vs-ventilation', icon:'lungs', stages:[
    ['Dispatch','You and your partner are sent to a home for an adult with difficulty breathing. A family member meets you and says the patient is in the living room.','What should guide your approach?',['Confirm scene conditions and observe the patient as you make contact.','Assume the cause is asthma and prepare a focused history.','Collect a complete medication list before approaching.'],0,'Use the dispatch information as a starting point. Your observations on arrival guide the next priority.'],
    ['First impression','The patient is sitting forward and pauses every few words to breathe. Both crew members are at the patient’s side.','What deserves your attention first?',['A complete history of past hospital stays.','The patient’s breathing and overall condition.','The name of the nearest pharmacy.'],1,'The effort and speech pattern are immediate findings. Use the primary assessment to characterize breathing and other life threats.'],
    ['Change in condition','The patient becomes harder to engage and chest movement looks smaller. The monitor still displays the earlier oxygen saturation.','How should you respond to the change?',['Wait for the monitor to show a new number.','Complete the remaining history questions.','Reassess the patient immediately and tell your partner what changed.'],2,'Smaller chest movements and reduced responsiveness call for immediate reassessment. The display should be interpreted alongside current findings.']
  ]},
  {slug:'dizziness-after-fall', title:'Dizziness after a fall', summary:'Distinguish what the crew sees from what bystanders report, then respond to a new finding.', category:'Assessment', guide:'emt-patient-reassessment', icon:'pulse', stages:[
    ['Arrival','The crew is called to a storefront for a fall. The patient is on the sidewalk. Pedestrians are stepping around them near a traffic lane.','What should the crew establish first?',['Whether a witness knows the patient’s medication list.','A safe approach and what help is needed to manage the scene.','Whether the patient remembers their last meal.'],1,'The traffic and crowd can affect safe access for both the crew and the patient. Assess those conditions before committing to the approach.'],
    ['Patient history','Once access is safe, you hear two different accounts. A witness says the patient tripped. The patient says they felt dizzy before falling.','How should you record these accounts?',['State both accounts and identify the source of each.','Record the witness account as fact.','Combine them into one explanation of the fall.'],0,'The sequence matters, and the accounts differ. Preserving the source of each helps the next clinician interpret the history.'],
    ['Reassessment','The patient was answering clearly and now needs their name repeated before responding.','What should take priority?',['Complete the witness interview.','Record the finding at the end of transport.','Repeat the primary assessment and communicate the change.'],2,'This is a change from baseline. Reassess immediate threats and tell your partner what you observed and when it changed.']
  ]}
];
const a=(prompt, choices, correct, rationale)=>({prompt,choices,correct,rationale});
export const tests = [
  {slug:'primary-assessment',title:'Primary Assessment Practice',category:'Assessment',icon:'pulse',guide:'primary-assessment',questions:[
    a('A patient cannot finish a sentence without stopping to breathe. What should the crew focus on first?', ['Detailed social history','Breathing and the rest of the primary assessment','Insurance information'],1,'Speech and visible breathing effort help identify an immediate assessment priority.'),
    a('Which observation belongs in your initial general impression?', ['A review of past lab results','The patient’s entire medication history','The patient’s appearance, position, and responsiveness'],2,'A general impression begins with findings that are apparent early in the encounter.'),
    a('What is the purpose of a primary assessment?', ['Identify immediate life threats','Complete the full head-to-toe exam','Determine the final hospital diagnosis'],0,'The primary assessment identifies threats that need attention right away.'),
    a('Which question is most directly about onset?', ['Where does it spread?','When did you first notice it?','How would you describe it?'],1,'Onset describes when and how the symptom began.'),
    a('Which detail is part of SAMPLE history?', ['Weather at the receiving facility','The crew’s route to the scene','The patient’s allergies'],2,'Allergies are the A in SAMPLE.'),
    a('Which is a symptom reported by the patient?', ['“I feel lightheaded.”','The patient sways when standing.','The patient’s breathing looks labored.'],0,'A symptom is experienced and described by the patient. The other details are crew observations.'),
    a('A patient becomes less responsive during the history. What should happen next?', ['Finish every history question','Repeat the primary assessment','Wait for another witness'],1,'A change in responsiveness warrants reassessment of immediate threats.'),
    a('Which handoff statement best describes a change over time?', ['“They were weird.”','“They had the usual symptoms.”','“They initially answered clearly and now only respond after their name is repeated.”'],2,'The comparison gives the receiving clinician an initial baseline and a concrete change.')
  ]},
  {slug:'scene-size-up',title:'Scene Size-Up Practice',category:'EMS Operations',icon:'map',guide:'scene-size-up',questions:[
    a('Dispatch reports one patient. You see a second injured person. What should you do?', ['Keep the original patient count','Update the patient count and consider additional resources','Wait to mention it during handoff'],1,'Arrival findings update the dispatch picture and help determine resource needs.'),
    a('You arrive at a call near moving traffic. What should guide the initial approach?', ['The quickest route regardless of traffic','The exact medical history','Safe access for the crew and patient'],2,'Traffic is a scene hazard. Establish a safe approach before committing to the patient.'),
    a('What does mechanism of injury describe?', ['How the injury occurred','The final medical diagnosis','Which hospital has an open bed'],0,'The mechanism describes the circumstances and forces involved in an injury.'),
    a('When does scene safety assessment end?', ['As soon as the crew sees the patient','It continues during the call','After the first set of vital signs'],1,'The conditions that affect the crew and patient can change throughout the encounter.'),
    a('What is a useful detail to include in an early resource request?', ['A guess about the final diagnosis','The patient’s billing information','The nature of the hazard or access problem'],2,'Specific scene information helps responding resources plan a safe approach.'),
    a('Which detail most directly affects getting the patient out?', ['A narrow, obstructed stairwell','The color of the room','The original call time'],0,'An obstructed route affects egress and can change which resources the crew needs.'),
    a('A witness gives a description that conflicts with dispatch. What should you do?', ['Treat dispatch as more reliable in every case','Gather observations and keep track of where each report came from','Ignore the witness and the dispatch description'],1,'Each report is one source. Verify what you can and identify the source of what you communicate.'),
    a('Which finding should prompt a new scene-size-up decision?', ['An additional hazard develops nearby','An already completed question is repeated','The crew remembers its station number'],0,'A new hazard changes the situation and can affect where the crew should work.')
  ]},
  {slug:'airway-breathing',title:'Airway & Breathing Practice',category:'Airway & Breathing',icon:'lungs',guide:'oxygenation-vs-ventilation',questions:[
    a('Ventilation describes which process?', ['Air moving in and out of the lungs','Blood moving through the body','A pulse oximeter displaying a number'],0,'Ventilation describes air movement. Oxygen saturation is a different measurement.'),
    a('What does a standard pulse oximeter estimate?', ['The cause of shortness of breath','Peripheral oxygen saturation','The volume of each breath'],1,'A pulse oximeter estimates oxygen saturation. It does not measure breath volume.'),
    a('Which observation adds information about breathing effort?', ['The name of a prior hospital','The patient’s shoe size','Visible effort to breathe and how often the patient pauses to speak'],2,'Work of breathing and speech pattern are observations you can compare over time.'),
    a('A patient has become quieter and is harder to engage. Why should you reassess?', ['Being quieter always indicates improvement','Less responsiveness can signal a change in condition','A recorded number is always more relevant than a new observation'],1,'The direction of change matters. Recheck responsiveness and breathing alongside other primary findings.'),
    a('Which statement describes a finding rather than a conclusion?', ['“The patient is definitely having an asthma attack.”','“The cause is known because of the dispatch note.”','“The patient pauses to breathe after every few words.”'],2,'Speech pattern is observable. The cause needs further assessment.'),
    a('Which pair should be interpreted together during a breathing assessment?', ['Oxygen saturation and observed breathing effort','Time of dispatch and shoe size','Patient height and the color of the equipment'],0,'The reading and observed signs describe different parts of the patient’s condition.'),
    a('Which finding is most useful to communicate when breathing changes?', ['“Something is different.”','“Chest movement looks smaller than at first contact.”','“The room feels colder.”'],1,'A specific comparison tells your partner which finding changed.'),
    a('Which is another way to describe oxygenation?', ['Air moving through the nose','The force of a cough','Supplying oxygen to the blood and tissues'],2,'Oxygenation concerns the delivery of oxygen to blood and tissues. Ventilation concerns moving air.')
  ]}
];
