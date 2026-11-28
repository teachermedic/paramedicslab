export const standards = 'https://www.ems.gov/assets/EMS_Education_Standards_2021_Updated2_24_25forEO.pdf';
export const guidelines = 'https://www.ems.gov/assets/EMT_Instructional_Guidelines.pdf';
export const registry = 'https://www.nremt.org/Handbooks/Certification-Examinations/Examinations-Content';
export const guides = [
  {
    slug:'primary-assessment', title:'EMT Primary Assessment', subtitle:'Find and address immediate life threats, then reassess as the patient and scene change.', category:'Assessment', icon:'pulse', time:'5 min read', practice:'primary-assessment', scenario:'shortness-of-breath',
    sections:[
      ['What the primary assessment answers','The primary assessment asks what threatens life right now and how urgently the patient needs care. Your scene size-up begins before patient contact. Once you can approach safely, form a general impression and assess responsiveness, airway, breathing, and circulation. Address immediate threats as you find them and request resources early when needed.'],
      ['What you can learn before the first vital sign','Notice how the patient is positioned, whether they can interact, how much effort breathing takes, and whether there is obvious major bleeding. These are observations you can communicate to a partner. A single measurement adds information to that picture.'],
      ['Make the priority explicit','A useful way to talk through an assessment is to say what you found, what concerns you most, and what you will check next. If a patient becomes less responsive, revisit the primary assessment. Changes in responsiveness, breathing, or perfusion may shift your priorities even when the chief complaint is unchanged.'],
      ['Worked example','A simulated patient says they have been short of breath since this morning. They pause every few words and lean forward to breathe. The initial observations give you a reason to focus on breathing and the patient’s overall condition before taking a detailed history. In the debrief, ask what the student actually observed and what they still need to assess.']
    ]
  },
  {
    slug:'sample-opqrst', title:'SAMPLE and OPQRST', subtitle:'Use two history-taking frameworks to understand a complaint and the context around it.', category:'Assessment', icon:'clipboard', time:'6 min read', practice:'primary-assessment', scenario:'shortness-of-breath',
    sections:[
      ['Keep the immediate priority in view','Use these questions once immediate life threats have been assessed or while another crew member addresses them. Start with an open invitation, such as “Tell me what happened,” and use a mnemonic to fill in the gaps.'],
      ['SAMPLE gathers background','S is signs and symptoms. A is allergies. M is medications. P is pertinent past history. L is last oral intake. E is events leading up to the illness or injury. Ask which medication was actually taken and when if that detail matters for the call.'],
      ['OPQRST describes a symptom','O is onset. P is provocation or palliation, what makes it better or worse. Q is quality. R is region and radiation. S is severity. T is timing and how the symptom has changed. The order can follow the conversation. Record the patient’s description and ask follow-up questions when it is unclear.'],
      ['Keep observations and reports distinct','A patient telling you “I felt dizzy” gives a symptom. Seeing the patient sway as they stand gives an observation. In a practice handoff, state which information came from the patient, a witness, or your assessment.']
    ]
  },
  {
    slug:'scene-size-up', title:'EMT Scene Size-Up', subtitle:'Recognize hazards, count patients, and identify the resources the call will need.', category:'EMS Operations', icon:'map', time:'5 min read', practice:'scene-size-up', scenario:'dizziness-after-fall',
    sections:[
      ['Start at dispatch and update on arrival','Dispatch provides a working description. As you approach, compare it with what you see, hear, and learn from witnesses. A scene can change during care. Continue watching for traffic, moving machinery, violence, environmental hazards, and other risks.'],
      ['Answer four questions','Can the crew approach safely? How many people may need care? What mechanism of injury or nature of illness is suggested? What additional resources could help? Communicate new information early, including a safe approach when relevant.'],
      ['Consider access and egress','Think about how the team will enter, how the patient can be reached, and how the crew will move out. A blocked stairwell, crowded room, or difficult terrain can change the resources you request.'],
      ['Worked example','Dispatch describes one fall at a busy storefront. On arrival you see a person lying near the curb and another seated against a wall who says they were struck. The initial report has changed. Reassess hazards and patient count, and communicate the new information before committing both crew members to one patient.']
    ]
  },
  {
    slug:'oxygenation-vs-ventilation', title:'Oxygenation vs. Ventilation', subtitle:'Understand the difference between oxygen entering the blood and air moving in and out.', category:'Airway & Breathing', icon:'lungs', time:'6 min read', practice:'airway-breathing', scenario:'shortness-of-breath',
    sections:[
      ['Start with two separate questions','Ventilation is the movement of air into and out of the lungs. Oxygenation is the process of supplying oxygen to the blood and tissues. They are related processes. A problem with one can exist even when a measurement related to the other appears reassuring.'],
      ['What a pulse oximeter estimates','Pulse oximetry estimates peripheral hemoglobin oxygen saturation. It does not directly measure how much air moves with each breath or how effectively carbon dioxide is being eliminated. Interpret it alongside the patient’s clinical presentation, especially if their condition changes.'],
      ['Describe what you see','In a learning exercise, describe breathing rate, visible effort, chest movement, and ability to speak. Compare those observations with earlier findings. A person who is quieter because they are becoming less responsive represents a different situation from someone who can speak more comfortably.'],
      ['Check your understanding','Ask a partner to describe a patient with a normal displayed saturation and small, shallow chest movements. What does the displayed number tell you? What important information about breathing still has to come from your assessment?']
    ]
  },
  {
    slug:'emt-patient-reassessment', title:'EMT Patient Reassessment', subtitle:'Compare the new assessment with the old one and explain what changed.', category:'Assessment', icon:'repeat', time:'5 min read', practice:'primary-assessment', scenario:'dizziness-after-fall',
    sections:[
      ['Reassessment is a comparison','Use the initial assessment as a baseline. Recheck the patient’s current condition, revisit concerns you identified earlier, and assess the response to anything the crew has done. The pattern over time can help another clinician understand why your priorities changed.'],
      ['Revisit the primary assessment when the patient changes','New confusion, less effective breathing, or other concerning changes call for a fresh look at immediate threats. Communicate the change to your partner using specific findings and a time when available.'],
      ['Use a clear comparison in handoff','An example from a simulated call: “Initially answered in full sentences. Five minutes later, needed questions repeated and gave one-word answers.” The listener can understand the direction of change and decide what they need to confirm.'],
      ['Practice from both perspectives','Have one partner describe an initial finding. The other provides a new finding. Each explains what changed, what to check next, and how to communicate it without guessing the cause.']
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
tests.unshift({slug:'emt-practice-test',title:'Free EMT Practice Test',category:'Mixed review',icon:'clipboard',guide:'primary-assessment',questions:tests.flatMap(t=>t.questions.slice(0,5))});
