const findNewDeficit = ['New finding present', 'No new finding elicited'];

const posteriorScreen = [
  ['B · Balance', 'Ask about new imbalance and observe seated posture.', 'Her spouse says she walked normally at breakfast. Now she tips to the right even while seated and needs support to stay upright.', 0, 'This is new loss of balance. The seated findings are enough to establish it. Keep her supported.'],
  ['E · Eyes', 'Ask about new changes in vision.', 'She sees two images with both eyes open. The double vision resolves when she covers either eye. The symptom is new.', 0, 'The new binocular double vision makes the eye component positive.'],
  ['F · Face', 'Ask for a smile and compare both sides.', 'Both corners of the mouth move equally. Her spouse confirms the face looks like it usually does.', 1, 'This maneuver shows no new facial asymmetry.'],
  ['A · Arms', 'Ask her to raise both arms and observe for asymmetry.', 'She holds both arms up together without a new drift or asymmetry.', 1, 'Arm drift is absent on this screen. The balance and vision findings still matter.'],
  ['S · Speech', 'Listen to a short sentence and check comprehension.', 'She speaks clearly, describes what happened, and follows your request.', 1, 'This screen did not elicit a speech or language change.'],
  ['T · Time', 'Ask her spouse to reconstruct the timeline.', 'Her spouse saw her walking and speaking normally at 08:05, left the room, then found her unsteady at 08:20. Dispatch was notified at 08:24.', 0, '08:05 is the last observed baseline. 08:20 is discovery and 08:24 is the call time. Report each separately and prenotify using the regional stroke pathway.', ['Report 08:05 as last known well and 08:20 as discovery', 'Report 08:20 as last known well', 'Use the 08:24 call time as onset']]
];

const wakeupScreen = [
  ['B · Balance', 'Ask the witness about balance and check the patient while seated.', 'He sits upright without support and reports no new imbalance. There has been no safe opportunity to observe walking.', 1, 'No new balance deficit was elicited. Document that gait was not assessed when unsafe or unnecessary.'],
  ['E · Eyes', 'Ask about changes in vision.', 'He answers appropriately with gestures and denies double vision or loss of vision. His eyes track you to both sides.', 1, 'There is no new vision change elicited on the screen.'],
  ['F · Face', 'Ask him to smile and compare both sides.', 'The right corner of his mouth barely moves. His partner says this is new.', 0, 'This is new right facial weakness.'],
  ['A · Arms', 'Ask him to hold both arms up.', 'The right arm drops within seconds while the left arm stays raised.', 0, 'New unilateral right arm weakness is a positive finding.'],
  ['S · Speech', 'Ask what happened and listen to his response.', 'He understands your question but struggles to find words and stops midsentence. His partner reports this is new.', 0, 'Word-finding difficulty is a language change even when individual words are clear.'],
  ['T · Time', 'Ask the witness when he was last at his usual baseline.', 'His partner spoke with him normally at 22:30 before sleep and discovered the deficits at 06:10. No one observed him in between.', 1, '22:30 is last known well and 06:10 is discovery. Use the regional pathway for wake-up stroke. An unknown onset does not settle treatment eligibility.', ['Report 06:10 as onset and last known well', 'Report 22:30 as last known well and 06:10 as discovery', 'Wait to alert until the exact onset is known']]
];

const screenItems = rows => rows.map(([label, action, observation, answer, feedback, options = findNewDeficit]) =>
  ({label, action, observation, answer, feedback, options}));

const alertness = ['0 · Alert', '1 · Arouses to minor stimulation', '2 · Requires repeated or strong stimulation', '3 · Reflex responses only or unresponsive'];
const twoTasks = ['0 · Both correct', '1 · One correct', '2 · Neither correct'];
const motor = ['0 · Holds without drift', '1 · Drifts without reaching the support surface', '2 · Some antigravity effort, then reaches the support surface', '3 · Movement without antigravity effort', '4 · No movement'];

const items = [
  ['1a · Level of consciousness', 'Observe responsiveness and use the level of stimulation needed to elicit a response.', alertness],
  ['1b · LOC questions', 'Ask age and current month. Use first answers. A nonaphasic barrier to speaking scores 1. Aphasia or stupor with failure to comprehend scores 2.', ['0 · Both correct', '1 · One correct or nonaphasic barrier to speech', '2 · Neither correct or unable to comprehend because of aphasia or stupor']],
  ['1c · LOC commands', 'Use the standard eye and hand commands. Observe each task.', twoTasks],
  ['2 · Best gaze', 'Assess horizontal eye movement.', ['0 · Normal', '1 · Partial gaze palsy', '2 · Forced deviation or total gaze paresis']],
  ['3 · Visual fields', 'Check upper and lower visual fields on both sides, then present visual stimuli on both sides at once. If the patient detects each side alone but misses one side when both are tested together, score 1 for visual extinction and use that finding when scoring item 11.', ['0 · No visual loss or extinction', '1 · Partial hemianopia or visual extinction', '2 · Complete hemianopia', '3 · Bilateral hemianopia or blindness']],
  ['4 · Facial palsy', 'Observe upper and lower facial movement.', ['0 · Symmetric', '1 · Minor weakness', '2 · Near-total or total lower facial weakness', '3 · Complete upper and lower facial paralysis']],
  ['5a · Left arm motor', 'Position the left arm and observe it for up to 10 seconds.', motor],
  ['5b · Right arm motor', 'Position the right arm and observe it for up to 10 seconds.', motor],
  ['6a · Left leg motor', 'With the patient supine, position and observe the left leg for up to 5 seconds.', motor],
  ['6b · Right leg motor', 'With the patient supine, position and observe the right leg for up to 5 seconds.', motor],
  ['7 · Limb ataxia', 'Test finger-to-nose and heel-to-shin as able. Score coordination loss beyond what weakness explains.', ['0 · Absent', '1 · One limb', '2 · Two limbs']],
  ['8 · Sensory', 'Compare awareness and sharpness of pin stimulus on both sides.', ['0 · Normal', '1 · Mild to moderate sensory loss', '2 · Severe or total sensory loss']],
  ['9 · Best language', 'Interpret performance on the standard picture, naming and reading tasks, with comprehension across the exam.', ['0 · No aphasia', '1 · Mild to moderate aphasia', '2 · Severe aphasia', '3 · Mute or global aphasia']],
  ['10 · Dysarthria', 'Listen for articulation using the standard word task.', ['0 · Clear articulation', '1 · Slurred but understandable', '2 · Unintelligible or anarthric']],
  ['11 · Extinction and inattention', 'Use the visual extinction finding from item 3, along with the rest of the exam. Score item 11 from the findings, not from the item 3 score alone.', ['0 · No abnormality', '1 · Inattention or extinction in one modality', '2 · Profound neglect or extinction in multiple modalities']]
];

const untestableReasons = {
  7: 'Amputation or joint fusion at the shoulder',
  8: 'Amputation or joint fusion at the shoulder',
  9: 'Amputation or joint fusion at the hip',
  10: 'Amputation or joint fusion at the hip',
  11: 'Amputation or joint fusion prevents testing',
  14: 'Intubation or another physical barrier to speech'
};

export const nihssItems = items.map(([label, action, options], index) => ({
  label, action, options, untestableReason: untestableReasons[index + 1]
}));

const anteriorFindings = [
  ['He is awake, tracks the examiner, and responds without prompting.', 0, 'He is alert without added stimulation.'],
  ['On the first attempt he gives his correct age and the current month.', 0, 'Both answers are correct on first response.'],
  ['He opens and closes his eyes and grips and releases with his stronger hand when asked.', 0, 'Both commands are completed. Use the nonparetic hand for the grip task.'],
  ['His eyes move fully left and right together without a gaze preference.', 0, 'Horizontal gaze is full and symmetric.'],
  ['He detects stimuli throughout both visual fields and identifies stimuli on both sides when presented together.', 0, 'The visual fields are intact, and double simultaneous visual stimulation does not elicit extinction.'],
  ['Forehead wrinkling and eye closure are symmetric, but there is almost no movement of the right lower face on smiling.', 2, 'Near-total weakness of the lower face scores 2. The upper face still moves.'],
  ['He holds his left arm in position for all 10 seconds without drift.', 0, 'No drift over the full arm interval.'],
  ['The right arm falls immediately when released. On the support surface, he moves it side to side but cannot lift it against gravity.', 3, 'Movement is present without antigravity effort.'],
  ['His left leg holds the position for all 5 seconds.', 0, 'No drift over the full leg interval.'],
  ['The right leg drifts downward before 5 seconds but stays above the support surface for the entire interval.', 1, 'Drift without reaching the support surface scores 1.'],
  ['On testable limbs he moves accurately toward targets. The weak right arm cannot reach against gravity and has no clear incoordination beyond weakness.', 0, 'The weak arm does not earn ataxia points for weakness alone.'],
  ['He detects the stimulus on the right face and limbs but consistently describes it as duller than on the left.', 1, 'The stimulus is perceived on both sides, with a clear reduction in sharpness on the affected side.'],
  ['He makes occasional naming and word-finding errors. He follows instructions, reads short phrases, and conveys the main events in the picture.', 1, 'Meaningful information is still conveyed despite clear language errors.'],
  ['Words he can produce are slurred, but the examiner can understand them.', 1, 'This score reflects articulation, separate from the word-finding deficit.'],
  ['He attends to both sides and consistently identifies both visual and tactile stimuli when they are presented together.', 0, 'There is no elicited extinction or neglect.']
];

const posteriorFindings = [
  ['She is alert and answers spontaneously.', 0, 'She responds without stimulation.'],
  ['She correctly gives both her age and the current month on the first attempt.', 0, 'Both questions are correct.'],
  ['She completes both the eye and hand commands.', 0, 'Both command tasks are completed.'],
  ['Both eyes move fully left and right together. She reports double vision; there is no observed horizontal gaze palsy.', 0, 'Diplopia can be important clinically even with a normal score on this horizontal gaze item.'],
  ['She detects stimuli throughout both visual fields and identifies stimuli on both sides when presented together.', 0, 'No visual loss or visual extinction is elicited.'],
  ['Her forehead, eye closure, and smile are symmetric.', 0, 'Facial movement is symmetric.'],
  ['She holds the left arm up for 10 seconds.', 0, 'Full hold without drift.'],
  ['She holds the right arm up for 10 seconds.', 0, 'Full hold without drift.'],
  ['Her left leg holds for 5 seconds.', 0, 'Full hold without drift.'],
  ['Her right leg holds for 5 seconds.', 0, 'Full hold without drift.'],
  ['With adequate strength, her right finger repeatedly overshoots the target, and her right heel repeatedly slips off the shin. The left limbs are accurate.', 2, 'Separate right arm and right leg coordination deficits count as two limbs. Seated truncal instability is important to report separately.'],
  ['She reports equal sensation and sharpness on both sides.', 0, 'No sensory asymmetry is elicited.'],
  ['She names objects, describes the picture, reads, and understands the tasks without language errors.', 0, 'Language performance is intact.'],
  ['Her articulation is clear on the standard word task.', 0, 'No slurring is elicited.'],
  ['She attends to both sides and identifies both stimuli during simultaneous testing.', 0, 'No extinction or neglect is elicited.']
];

const nihItems = findings => items.map(([label, action, options], index) => {
  const [observation, answer, feedback] = findings[index];
  return {label, action, options, observation, answer, feedback};
});

export const strokeExams = {
  befast: {
    cases: [
      {name: 'Sudden imbalance at breakfast', intro: 'A 67-year-old needs help sitting upright. She is alert and her breathing is adequate. Your partner is obtaining vital signs and glucose while you screen for new neurologic findings.', steps: screenItems(posteriorScreen)},
      {name: 'New weakness after waking', intro: 'A 72-year-old is awake with adequate breathing. His partner says something is different this morning. Establish new deficits and record both last known well and symptom discovery.', steps: screenItems(wakeupScreen)}
    ]
  },
  nihss: {
    scored: true,
    cases: [
      {name: 'Right-sided weakness and language change', intro: 'Use the simulated findings to score all 15 entries in order. Assume no pre-existing deficits or test barriers. Scores reflect performance on the observed trials.', steps: nihItems(anteriorFindings)},
      {name: 'Double vision and loss of balance', intro: 'The patient from the breakfast case has adequate strength but marked difficulty sitting unsupported. Use the findings to assign a score to each NIHSS entry.', steps: nihItems(posteriorFindings)}
    ]
  }
};
