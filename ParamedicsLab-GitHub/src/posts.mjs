import {missedQuestionPost} from './missed-question.mjs';
import {medicationMathPost} from './medication-math-post.mjs';
import {anaphylaxisPost} from './anaphylaxis-post.mjs';
import {acuteAbdomenPost} from './acute-abdomen-post.mjs';
import {testingIsAJokePost} from './testing-is-a-joke-post.mjs';

export const posts = [
  {
    "slug": "acute-abdomen-ems-case",
    "categories": [
      "medical-emergencies",
      "abdominal-emergencies"
    ],
    "title": "EMS Abdominal Pain Case: What Would Make You Move Faster?",
    "summary": "Work a case of sudden abdominal pain with near-syncope. Decide what changes transport urgency and practice giving an ED radio report.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "An EMS case for EMT, AEMT, and paramedic students."
      },
      {
        "type": "paragraph",
        "text": "Dispatch says “abdominal pain.” You find a 72-year-old who had a sudden onset of abdominal pain that now radiates into their back. They’re pale, sweaty, and say they almost passed out. When you gently examine the abdomen, it feels soft."
      },
      {
        "type": "paragraph",
        "text": "Before you press play: Which finding matters most here? What would you do in the first two minutes?"
      },
      {
        "type": "video",
        "id": "BhB-Rx9hsfs",
        "title": "The Acute Abdomen"
      },
      {
        "type": "paragraph",
        "text": "After you watch: Go back to the case. Name one diagnosis you can’t afford to miss, one finding that makes it plausible, and one thing you’d reassess en route."
      },
      {
        "type": "paragraph",
        "text": "The soft abdomen is the detail that makes this case worth teaching. Sudden pain, near-syncope, and signs of poor perfusion still demand attention. A leaking or ruptured abdominal aortic aneurysm is one possibility to keep in mind. A systematic review and meta-analysis found that hypotension and a pulsatile abdominal mass were each absent in many patients with a confirmed rupture. You can’t use the absence of either finding to rule it out."
      },
      {
        "type": "list",
        "items": [
          "EMT — Spot the pattern. Assess airway, breathing, and circulation. Look at skin, mental status, and pulse quality. Get vital signs and reassess for changes. Let the signs of poor perfusion guide the urgency of transport.",
          "AEMT — Follow the trend. If the patient gets less alert and their pulse feels weaker, how does that change your plan? Think through vascular access and shock care within local protocol while keeping transport moving.",
          "Paramedic — Let the physiology guide the plan. If this is internal bleeding, loss of circulating volume can reduce venous return and stroke volume. How would that possibility shape your resuscitation goals, destination decision, and early alert under your local protocol?"
        ]
      },
      {
        "type": "paragraph",
        "text": "Try giving the radio report in one breath. Give the ED the complaint, what you found, the vital sign trend, and your ETA. Fill in the brackets with your own findings for the exercise."
      },
      {
        "type": "quote",
        "text": "Medic [unit] en route with a 72-year-old with sudden abdominal pain going into their back. They’re pale and diaphoretic and say they almost passed out. Initial BP was [initial BP]; repeat is [repeat BP]. Heart rate is [rate]. ETA [minutes]."
      }
    ],
    "refs": [
      [
        "https://doi.org/10.1111/acem.14475",
        "Fernando et al. (2022). Diagnostic accuracy of signs, symptoms, and imaging for ruptured AAA: systematic review and meta-analysis."
      ],
      [
        "https://pubmed.ncbi.nlm.nih.gov/22626739/",
        "Iedema et al. (2012). IMIST-AMBO emergency department handover study; the radio report is a teaching adaptation."
      ]
    ]
  },
  {
    "slug": "anaphylaxis-ems-video",
    "categories": [
      "medical-emergencies"
    ],
    "title": "Anaphylaxis in EMS: What Comes First?",
    "summary": "Watch Eric McCullough’s video, then work through an EMS scenario about recognizing anaphylaxis and deciding what comes first.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "A patient tells you their throat feels tight a few minutes after eating. Their voice is getting hoarse, and they’re wheezing. You don’t see hives. What would make you act now, and what can your partner do while you’re treating the patient?"
      },
      {
        "type": "video",
        "id": "VuoulC3pYZI",
        "title": "Now What? — Anaphylaxis"
      },
      {
        "type": "heading",
        "text": "What changes your urgency?"
      },
      {
        "type": "paragraph",
        "text": "The timing and the change in voice matter. Hoarseness after a likely allergen exposure raises concern for laryngeal involvement. Wheezing suggests lower-airway involvement. Ask about the exposure as your crew assesses airway, breathing, and circulation. Anaphylaxis can occur without hives or other skin findings."
      },
      {
        "type": "heading",
        "text": "What can your crew do in parallel?"
      },
      {
        "type": "paragraph",
        "text": "Intramuscular epinephrine is first-line treatment for anaphylaxis. Give or assist with it according to your scope and local protocol. As one person handles epinephrine, the other can prepare airway and ventilation equipment, assess perfusion, and coordinate transport. Antihistamines can help skin symptoms, but they do not treat airway compromise or shock and should not delay epinephrine."
      },
      {
        "type": "heading",
        "text": "Change one finding"
      },
      {
        "type": "reveal",
        "prompt": "The wheezing has eased, but the patient is now pale, less alert, and has a weaker radial pulse. What changed?",
        "answer": "The new findings raise concern for worsening perfusion. Reassess airway, breathing, and circulation together. Follow your protocol for ongoing anaphylaxis and shock care, and communicate the change early. The improvement in one respiratory finding doesn’t establish that the patient is recovering."
      },
      {
        "type": "link",
        "href": "/posts/anaphylaxis-emt-mini-lecture/",
        "label": "Review the anaphylaxis mini-lecture and illustrated worksheet"
      }
    ],
    "refs": [
      [
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC7607509/",
        "Cardona et al. World Allergy Organization anaphylaxis guidance 2020."
      ],
      [
        "https://pubmed.ncbi.nlm.nih.gov/38108678/",
        "Golden et al. Anaphylaxis: A 2023 practice parameter update."
      ]
    ]
  },
  missedQuestionPost,
  medicationMathPost,
  testingIsAJokePost,
  acuteAbdomenPost,
  anaphylaxisPost,
  {
    slug:'10-things-to-know-about-emt-school',
    categories:['study-skills'],
    title:'10 Things to Know About EMT School',
    summary:'Ten field habits to practice in EMT school, from scene safety and assessment to the patient handoff.',
    blocks:[
      {type:'paragraph', text:'EMT school gives you a lot to learn. These ten habits give you a place to start. Practice them in lab, use them during scenarios, and pay attention to what changes as the call unfolds.'},
      {type:'heading', text:'1. Scene safety comes first'},
      {type:'paragraph', text:'Scenes are dynamic. Make sure it’s safe for you and your partner to approach, and keep checking as the call unfolds. Body substance isolation (BSI) is part of that assessment. The personal protective equipment you need may change with the situation.'},
      {type:'heading', text:'2. Form your general impression quickly'},
      {type:'paragraph', text:'Note the patient’s apparent age, chief complaint, general appearance, and level of distress. Establish urgency within seconds of making contact. You’ll get quicker at this with time and exposure.'},
      {type:'heading', text:'3. Address life threats as you find them'},
      {type:'paragraph', text:'Airway, breathing, and circulation are part of the primary assessment. Identify and address immediate threats as you find them, including life-threatening external bleeding. Then reassess to see whether what you did helped.'},
      {type:'heading', text:'4. Control severe bleeding promptly'},
      {type:'paragraph', text:'Apply direct pressure promptly. When indicated, use a tourniquet for life-threatening bleeding from an extremity or pack a suitable junctional wound according to your training and protocol. Severe bleeding is a preventable cause of death in trauma. Be aggressive. B-E aggressive.'},
      {type:'heading', text:'5. Vital signs tell the story'},
      {type:'paragraph', text:'Pulse, respirations, blood pressure, oxygen saturation (SpO₂), and skin signs each tell you something about the patient’s condition. One reading gives you a snapshot. Two points form a line. Three begin to show a trend. Reassess and compare your findings, especially when the patient’s condition changes or after an intervention.'},
      {type:'heading', text:'6. Consider spinal motion restriction when trauma is suspected'},
      {type:'paragraph', text:'An unresponsive patient can’t give you a history or participate in the exam. Look for evidence of trauma. If blunt trauma is known or suspected, limit unnecessary spinal movement as indicated by local protocol while managing the airway and breathing.'},
      {type:'heading', text:'7. Shock is inadequate tissue perfusion'},
      {type:'paragraph', text:'Whether the cause is cardiogenic, hypovolemic, distributive, or obstructive, focus on the immediate threats you can address. Give oxygen when indicated, position the patient as their condition allows, prevent heat loss, and arrange prompt transport to appropriate care. Reassess as you go.'},
      {type:'heading', text:'8. Recognize time-sensitive medical emergencies'},
      {type:'paragraph', text:'Stroke, seizures, anaphylaxis, diabetic emergencies, and cardiac arrest each have their own presentation and protocol. Learn what puts each one on your radar and which findings change what you need to do next. Recognizing a time-sensitive emergency gets the patient to the right care sooner.'},
      {type:'heading', text:'9. Quality chest compressions buy time until defibrillation'},
      {type:'paragraph', text:'Push hard and fast, allow full chest recoil, and keep interruptions short. Use the AED as soon as it’s available and deliver a shock promptly if advised. Resume compressions immediately afterward.'},
      {type:'heading', text:'10. Documentation, communication, and handoff matter'},
      {type:'paragraph', text:'A precise verbal report and an accurate patient care record help the next team continue care. Tell them what you found, what changed, what you did, and how the patient responded. Organize your thoughts and think before you speak.'}
    ],
    related:['scene-size-up','primary-assessment','emt-patient-reassessment','bleeding-and-shock','aha-bls-review'],
    refs:[
      ['https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support-','AHA 2025 Adult Basic Life Support'],
      ['https://cpr.heart.org/en/resuscitation%20science/2024%20first%20aid%20guidelines','AHA and American Red Cross 2024 First Aid Guidelines'],
      ['https://naemsp.org/wp-content/uploads/2023/10/Spinal-Motion-Restriction-in-the-Trauma-Patient-A-Joint-Position-Statement.pdf','ACS-COT, ACEP, and NAEMSP Joint Position Statement on Spinal Motion Restriction'],
      ['https://nasemso.org/wp-content/uploads/National-Model-EMS-Clinical-Guidelines_2022.pdf','NASEMSO National Model EMS Clinical Guidelines']
    ]
  }
];
