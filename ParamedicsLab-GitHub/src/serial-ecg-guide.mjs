export const serialECGReferences = [
  ['https://doi.org/10.1016/j.jacc.2024.11.009','2025 ACC/AHA multisociety guideline on acute coronary syndromes'],
  ['https://pmc.ncbi.nlm.nih.gov/articles/PMC10691881/','2022 ACC acute chest pain pathway: ischemic ECG patterns and mimics'],
  ['https://doi.org/10.1016/j.jacc.2007.01.024','AHA/ACCF/HRS ECG standardization: recording and electrode placement'],
  ['https://doi.org/10.13026/C28C71','Bousseljot, Kreiseler, and Schnabel: PTB Diagnostic ECG Database, PhysioNet'],
  ['https://opendatacommons.org/licenses/by/1-0/','ECG recording data license: Open Data Commons Attribution 1.0']
];

export const serialECGSections = [
  ['Read the tracing in the same order every time', [
    ['p','A 12-lead ECG gives you twelve views of the heart’s electrical activity. Start with a consistent read, then look for ischemia with the symptoms and perfusion findings in front of you. Compare the ECG yourself before relying on the monitor’s interpretation.'],
    ['ol',[
      ['Check the recording.','Confirm the time, symptoms at acquisition, artifact, speed, gain, and electrode placement. At 25 mm/s and 10 mm/mV, one small square is 0.04 seconds across and 0.1 mV high. One large square is 0.20 seconds across.'],
      ['Read the rhythm and rate.','Check regularity and the relationship of P waves to QRS complexes. Use the longest available rhythm strip. For a regular rhythm at standard speed, divide 300 by the number of large squares between adjacent R waves.'],
      ['Check axis and intervals.','Leads I and aVF give a quick frontal axis screen. If I is positive and aVF is negative, check II before calling left axis deviation. Check PR, QRS width, and corrected QT. A QRS of 120 ms or more should prompt you to identify the conduction pattern before interpreting repolarization.'],
      ['Survey morphology.','Inspect R-wave progression, Q waves, the ST segment, and T waves. Find the J point at the junction of the QRS and ST segment. Compare it with an isoelectric reference, usually the TP segment when it is visible.'],
      ['Compare neighbors and prior ECGs.','Read anatomically related leads together, check opposing leads for reciprocal changes, and compare the same lead on each recording. Note the symptoms and perfusion at each recording.']
    ]],
    ['figure',{
      file:'ecg-ptb-healthy.webp', width:2160, height:1155,
      alt:'Twelve labeled ECG leads on a calibrated ECG grid from the PhysioNet PTB database. The leads are displayed in three rows of four simultaneous excerpts.',
      caption:'Recorded ECG. A simultaneous 2.5-second excerpt from PTB Diagnostic ECG Database record patient104/s0306lre, labeled healthy control in the database. Lead offsets were centered for display. Small grid squares are 0.04 s by 0.1 mV.'
    }],
    ['reveal',[
      'Estimate the rate and check the frontal axis on the recorded ECG',
      'In lead II, successive R waves are about 0.91 seconds apart, for a rate of roughly 66 beats per minute. Look for the P wave before each narrow QRS. Leads I and aVF are predominantly positive, placing the mean frontal QRS axis in the usual normal quadrant.'
    ]]
  ]],
  ['Place the leads so the comparison means something', [
    ['p','Get a 12-lead early when acute coronary syndrome (ACS) is suspected. Keep electrode placement consistent between recordings and document any changes. Movement, poor skin contact, misplaced electrodes, and different gain settings can create apparent changes.'],
    ['ul',[
      ['V1 and V2','Fourth intercostal space at the right and left sternal borders, respectively.'],
      ['V4, then V3','Place V4 in the fifth intercostal space at the left midclavicular line. Place V3 midway between V2 and V4.'],
      ['V5 and V6','Keep both level with V4. Place V5 at the left anterior axillary line and V6 at the left midaxillary line.']
    ]],
    ['p','If the chest leads suddenly look different after the patient is moved, check electrode positions and the patient at the same time. V1 and V2 placed too high can alter the QRS and ST-T appearance. Label a corrected tracing so the receiving team can tell when the setup changed.']
  ]],
  ['Know which leads to compare', [
    ['ul',[
      ['Inferior: II, III, aVF.','Look at I and aVL for reciprocal ST depression when there is inferior ST elevation.'],
      ['Lateral: I, aVL, V5, V6.','Look at both the high lateral limb leads and the lateral chest leads. Inferior leads may show reciprocal change.'],
      ['Anterior and septal views: V1–V4.','Read the pattern across the chest leads. V1–V2 are commonly labeled septal and V3–V4 anterior. These groupings help localize the ECG change. Culprit artery anatomy varies.'],
      ['Posterior and right ventricular views.','The standard ECG can suggest involvement in these regions. Supplemental leads let you look at them more directly.']
    ]],
    ['p','Contiguous means viewing neighboring regions of the heart. II, III, and aVF belong together even when printed far apart. A reciprocal change can strengthen a regional interpretation. Always consider whether it is new and consistent with the rest of the tracing.']
  ]],
  ['Measure the ST segment and recognize important patterns', [
    ['p','For adults with suspected ACS, the standard ST-elevation criteria use the J point in at least two anatomically contiguous leads. Outside V2–V3 the threshold is 1 mm. In V2–V3 it is 2 mm for men 40 or older, 2.5 mm for men younger than 40, and 1.5 mm for women. Apply criteria in context, especially with LVH, left bundle branch block, or ventricular pacing.'],
    ['figure',{
      file:'ecg-j-point.webp', width:1500, height:795,
      alt:'Schematic ECG showing an isoelectric TP segment and a J point two small squares, or 2 mm, above it.',
      caption:'Teaching schematic. Measure vertically from the reference baseline to the J point, where the QRS ends. The illustrated difference is 2 mm at standard gain.'
    }],
    ['ul',[
      ['Dynamic ST depression or T-wave change.','Compare shape, depth, distribution, and change with symptoms. New horizontal or downsloping ST depression in contiguous leads can be ischemic.'],
      ['Hyperacute T waves.','Watch for new broad-based, bulky T waves disproportionate to the QRS in a regional distribution. Compare neighboring leads and any prior tracing.'],
      ['Wide QRS and secondary ST-T changes.','In left bundle branch block or ventricular pacing, consider a protocol-approved approach such as modified Sgarbossa. Identify ST deviation concordant with the main QRS direction or excessively discordant in proportion to the preceding S wave. A new left bundle branch block alone is insufficient to diagnose acute infarction.']
    ]],
    ['callout','An initial ECG without diagnostic ST elevation can occur in ACS. Get serial tracings when suspicion remains high, symptoms persist or recur, or the patient deteriorates. Obtain repeats during transport when feasible and prioritize immediate care and transport.']
  ]],
  ['Add posterior or right-sided leads when indicated', [
    ['p','Horizontal ST depression in V1–V3 during ongoing ischemic symptoms should raise suspicion for posterior infarction, particularly with a prominent anterior R wave and upright T waves. A prominent R wave may be absent early. Obtain V7–V9 as indicated by your protocol.'],
    ['ul',[
      ['Posterior leads.','Place V7 at the left posterior axillary line, V8 at the left midscapular line, and V9 at the left paraspinal line. Keep them at the same horizontal level as V6. Label the recording as posterior. Small ST elevations in these leads can be significant.'],
      ['Right-sided leads.','When inferior infarction is suspected, consider right-sided leads to assess for right ventricular involvement. V4R mirrors V4 on the right fifth intercostal space at the midclavicular line. Label the recording as right-sided and use local interpretation and care protocols.']
    ]],
    ['figure',{
      file:'ecg-ptb-infarct-review.webp', width:2160, height:1155,
      alt:'Recorded 12-lead ECG with a prominent upright R wave in V1 and inverted T waves in III and aVF.',
      caption:'Recorded ECG. PTB Diagnostic ECG Database record patient001/s0010_re, obtained during an admission for myocardial infarction. The leads show simultaneous 2.5-second excerpts centered for display. This recording comes from a different person than the reference ECG above.'
    }],
    ['reveal',[
      'Find one anterior and one inferior observation on this recorded ECG',
      'V1 has a prominent upright R wave. III and aVF have inverted T waves. Describe what you see before assigning a cause. A prominent R wave has several explanations. If this were a patient with current ischemic symptoms and anterior ST depression, inspect the rest of the tracing, obtain posterior leads when indicated, and compare prior or repeat ECGs.'
    ]]
  ]],
  ['Work the serial case before opening the answers', [
    ['p','A 58-year-old reports 25 minutes of substernal pressure and diaphoresis. At 14:06 the pressure is 4/10 with a BP of 130/82. At 14:14 en route, the pressure increases to 8/10, the skin is cool, and the BP falls to 100/68. Both tracings use the same electrode positions, speed, and gain.'],
    ['figure',{
      file:'ecg-serial-inferior.webp', width:1890, height:1500,
      alt:'Simulated serial ECG excerpts showing leads II, III, aVF and aVL at 14:06 and 14:14. The later inferior leads are elevated at the J point and the aVL ST segment is depressed.',
      caption:'Simulated teaching case. Compare the same lead across the row. The first and second columns use the same calibration. These four leads are excerpts from the fictional case.'
    }],
    ['reveal',[
      '14:06 — What can you conclude from this tracing?',
      'These selected inferior and high lateral leads show no diagnostic ST elevation. The pressure and diaphoresis still warrant assessment for ACS, review of all twelve leads, and a repeat ECG as the clinical picture evolves.'
    ]],
    ['reveal',[
      '14:14 — Which leads changed, and how would you describe the pattern?',
      'The illustrated J points in II, III, and aVF are about 1.6, 2.3, and 2.0 mm above baseline, respectively. Lead aVL develops roughly 1.5 mm of reciprocal ST depression. In this clinical context, the dynamic pattern supports acute inferior STEMI. Continue reassessment, transmit both tracings, and follow local activation and destination protocols.'
    ]],
    ['reveal',[
      'What should your receiving report include?',
      '“Initial 12-lead at 14:06 was nondiagnostic for ST elevation. At 14:14, pressure increased from 4 to 8 out of 10 and pressure fell from 130/82 to 100/68. Repeat ECG shows new ST elevation in II, III, and aVF with reciprocal depression in aVL. We are transmitting both tracings.” Include care already provided, the response, current perfusion, and your ETA.'
    ]]
  ]],
  ['Check for mimics before you commit', [
    ['ul',[
      ['Early repolarization.','Compare with prior tracings and look for a stable pattern such as J-point notching. A concave ST segment can also appear with acute ischemia.'],
      ['Pericarditis.','Widespread ST elevation with PR depression can suggest pericarditis. Weigh regional reciprocal changes, symptoms, and the serial tracing.'],
      ['LVH, bundle branch block, and pacing.','Identify the QRS pattern first, then decide whether the ST-T changes are expected or concerning for superimposed ischemia.'],
      ['Artifact and lead reversal.','Unexpected global changes, baseline motion, or a markedly different limb-lead pattern after movement should prompt a setup check and a repeat when feasible.']
    ]]
  ]],
  ['Take a reproducible approach to the next tracing', [
    ['p','For every repeat, record the ECG time, symptom change, vital-sign trend, acquisition changes, and which leads evolved. If you have additional leads or a prior ECG, transmit them with clear labels. Keep reassessment and notification tied to the patient’s condition as well as the monitor.']
  ]]
];
