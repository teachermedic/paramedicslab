export const guideDetails = {
  'primary-assessment': {
    takeaways: [
      'Use the scene size-up and general impression to decide what you need to assess first.',
      'Describe and act on an immediate threat before collecting lower-priority history.',
      'Repeat the primary assessment when the patient changes or after a significant intervention.'
    ],
    comparison: {
      title:'What the first assessment should tell you',
      columns:['Assessment','What to look for','Why it changes the next step'],
      rows:[
        ['General impression','Position, apparent distress, interaction, obvious bleeding','Helps you prioritize and decide whether to request help early.'],
        ['Airway','Can air pass? Can you hear obstruction or see material interfering with airflow?','A threatened airway can make a detailed history premature.'],
        ['Breathing','Rate, chest movement, effort, speech, and effectiveness','A respiratory rate or saturation reading alone does not show effective ventilation.'],
        ['Circulation','Major bleeding, pulse quality, skin findings, and changes in mental status','The trend can raise concern for poor perfusion even before a single measurement looks abnormal.']
      ]
    },
    practice: {
      title:'Worked example: the first impression changes',
      observe:'A patient sitting upright can answer in phrases, but pauses to breathe. A family member offers a full medication list as your partner brings the monitor. Moments later, the patient speaks less and is harder to engage.',
      prompt:'What should change in your plan, and what should you tell your partner?',
      answer:'Repeat the primary assessment promptly and compare breathing and responsiveness with the earlier findings. Tell your partner what changed in observable terms, such as “Now taking smaller breaths and only responding after I repeat their name.” Split tasks if you can. A focused history becomes useful once immediate threats are being addressed.'
    },
    pitfalls:['Treating a saturation reading as a substitute for observing ventilation.','Completing every question in SAMPLE before reassessing a deteriorating patient.','Reporting that the patient “got worse” without describing what changed.']
  },
  'sample-opqrst': {
    takeaways:['Use OPQRST to describe one symptom and SAMPLE to gather the relevant background.','Record the patient’s account in their words when it clarifies the timeline or quality.','Separate a witness report, a patient symptom, and your own observation.'],
    comparison:{title:'Turn each question into a useful handoff detail',columns:['Question','Example answer','What it adds'],rows:[
      ['When did it begin?','“When I was carrying groceries at 2 p.m.”','An onset time and an activity at onset.'],
      ['What makes it better or worse?','“I feel worse when I stand.”','A relationship between position and the symptom.'],
      ['Has it changed since it started?','“It used to come and go. Now it’s constant.”','A trend that may change how you prioritize the call.']
    ]},
    practice:{title:'Worked example: two accounts of a fall',observe:'A witness says the patient tripped. The patient says they felt lightheaded before falling. Your partner notices that the patient needs the question repeated.',prompt:'Which statements belong in the handoff, and what takes priority now?',answer:'Report each account with its source. Describe your own observation separately. The change in responsiveness calls for a primary reassessment before finishing the history.'},
    pitfalls:['Documenting a symptom as a crew finding.','Assuming a symptom started at the moment dispatch received the call.','Treating the mnemonic as a script when a patient already answered a question.']
  },
  'trauma-primary-survey': {
    takeaways:['Give mechanism, injury pattern, and current physiology different jobs in your assessment.','Use parallel roles for immediate threats when the crew has enough people.','Explain your destination decision using the findings and applicable local criteria.'],
    comparison:{title:'Use the right evidence for each decision',columns:['Evidence','Example','Decision it informs'],rows:[
      ['Scene and mechanism','Fall from a platform with a difficult approach','Resources, safe access, and injuries to consider.'],
      ['Injury pattern','Active bleeding requiring a tourniquet or wound packing with continuous pressure','An immediate bleeding-control priority and a high-risk feature in the ACS field triage guideline.'],
      ['Mental status and physiology','Increasing confusion and weaker pulses after an initially reassuring assessment','Reassess immediate threats, consider other injuries, and communicate the trend.'],
      ['Local triage protocol','Your system’s criteria and designated trauma destinations','Which destination to choose and how early to notify it.']
    ]},
    practice:{title:'Worked example: bleeding is controlled, but the patient changes',observe:'A patient fell from a work platform. Your partner controls obvious leg bleeding. While preparing to move, the patient becomes pale and needs questions repeated.',prompt:'What can you conclude about the bleeding you treated, and what still needs to be checked?',answer:'You can describe whether the external bleeding stopped. Reassess current perfusion and other immediate threats, consider occult bleeding, and reconsider the destination under local protocol. Give the receiving team the timeline and your response to the change.'},
    pitfalls:['Letting a visible injury distract you from the rest of the primary survey.','Using an initial blood pressure to dismiss later signs of poor perfusion.','Relying on mechanism alone to decide how urgently the patient needs care.']
  },
  'out-of-hospital-birth': {
    takeaways:['Prepare separate maternal and newborn roles if delivery appears imminent.','Keep the assessments, timelines, and handoff details for the two patients distinct.','Recognize when the newborn transition or maternal bleeding calls for reassessment.'],
    comparison:{title:'Two patients, two reassessments',columns:['Patient','Initial observations','What to report'],rows:[
      ['Mother','Bleeding trend, responsiveness, perfusion, and relevant obstetric history','Delivery time, change in bleeding or perfusion, and response to care.'],
      ['Newborn','Breathing, tone, heart rate, and temperature support','Birth time, initial findings, response to warming or ventilation, and any escalation.']
    ]},
    practice:{title:'Worked example: one patient improves while the other worsens',observe:'After a field delivery, the newborn is breathing and has good tone. The mother reports feeling faint and the crew sees increasing bleeding.',prompt:'Which patient needs a new primary assessment, and what work can proceed in parallel?',answer:'Prioritize maternal reassessment and communicate the new bleeding and perfusion findings. A second team member can continue newborn observation and thermoregulation. Report findings separately so a reassuring newborn assessment doesn’t obscure a maternal emergency.'},
    pitfalls:['Assuming a stable newborn means the call is stable.','Waiting for an exact blood-loss estimate before reassessing a deteriorating patient.','Giving the receiving team one set of findings for both patients.']
  },
  'pediatric-assessment-triangle': {
    takeaways:['Form a first impression from appearance, work of breathing, and circulation to skin.','Confirm that first impression with a hands-on primary assessment and age-appropriate vital signs.','Use the caregiver’s description of baseline to interpret changes in behavior.'],
    comparison:{title:'What each part of the triangle adds',columns:['Component','Observable clues','Helpful follow-up'],rows:[
      ['Appearance','Tone, interaction, consolability, gaze, and quality of speech or cry','Ask what the child is normally like and whether alertness or interaction changed.'],
      ['Work of breathing','Position, retractions, nasal flaring, abnormal sounds, and visible chest movement','Assess actual air movement and whether breathing remains effective.'],
      ['Circulation to skin','Pallor, mottling, or cyanosis when present','Consider lighting and baseline, then evaluate perfusion alongside the other findings.']
    ]},
    practice:{title:'Worked example: a quieter child',observe:'A preschooler had visible retractions and was fighting the exam. The child is now quieter. Retractions are less prominent, but chest movement is smaller and the caregiver says the child is unusually sleepy.',prompt:'Which observations argue for repeating the primary assessment?',answer:'Reduced chest movement and declining responsiveness together suggest possible fatigue and deteriorating ventilation. Reassess breathing and perfusion promptly. A child becoming quieter can represent a change in appearance even when the breathing effort looks less dramatic.'},
    pitfalls:['Treating the triangle as the full assessment.','Assuming quieter breathing always means improvement.','Ignoring a caregiver’s report of behavior that is markedly different from baseline.']
  },
  'neonatal-resuscitation-review': {
    takeaways:['Recognize when a newly born infant needs assisted ventilation.','Distinguish elapsed time on the clock from time with effective, chest-moving ventilation.','Use the newborn-at-birth pathway for decisions about compressions and reassessment.'],
    comparison:{title:'Three heart-rate decisions at birth',columns:['Situation','What to review'],rows:[
      ['Apnea, gasping, or persistent heart rate below 100/min after initial steps','Start indicated assisted ventilation promptly. Look for chest movement and an improving heart rate.'],
      ['Heart rate below 60/min with inadequate chest movement','Correct ventilation. The 30-second threshold depends on ventilation that actually inflates the lungs.'],
      ['Heart rate remains below 60/min after 30 seconds of effective ventilation','Start coordinated neonatal compressions and ventilation at 3:1 under the neonatal pathway.']
    ]},
    practice:{title:'Worked example: the timer has passed but the chest has not moved',observe:'After birth, a term infant is apneic. The crew starts assisted ventilation. At the 30-second mark the heart rate is below 60/min, and no visible chest movement has occurred.',prompt:'Which finding has to change before calling those 30 seconds effective ventilation?',answer:'Correct the ventilation problem and confirm lung inflation through visible chest movement. Use the appropriate airway escalation within local scope and protocol. If heart rate remains below 60/min after 30 seconds of effective ventilation, the newborn compression criterion is met.'},
    pitfalls:['Waiting for an Apgar score to begin indicated ventilation.','Counting attempted inflations as effective when the lungs are not inflating.','Applying the older-infant BLS ratio to a newly born infant who needs resuscitation at delivery.']
  }
};
