export const medicationMathPost = {
  slug:'ems-medication-math',
  title:'EMS Medication Math: Pounds, Kilograms, Doses, and Concentrations',
  summary:'Convert pounds and kilograms, calculate a weight-based dose, read a real vial label, and turn an infusion order into a pump rate.',
  related:['endocrine-hematologic-emergencies'],
  blocks:[
    {type:'paragraph',text:'The order says 0.3 mg of epinephrine. The vial holds 1 mL. How much do you draw up? The syringe tells you the volume. You need the concentration on the vial to know how much medication that volume contains.'},
    {type:'paragraph',text:'Work in this order: convert the weight if needed, calculate the dose, then use the concentration to find the volume. For an infusion, convert that volume to the time unit on the pump. In patient care, use the ordered dose, the concentration in your hand, and your local protocol for indication, route, dose limits, and preparation.'},
    {type:'heading',text:'1. Convert pounds to kilograms and back'},
    {type:'paragraph',text:'One kilogram is about 2.2 pounds. Use 2.2 for the exercises here and follow your protocol’s conversion and rounding rules in practice.'},
    {type:'list',items:[
      'Pounds to kilograms: divide by 2.2. Example: 176 lb ÷ 2.2 = 80 kg.',
      'Kilograms to pounds: multiply by 2.2. Example: 18 kg × 2.2 = 39.6 lb.'
    ]},
    {type:'paragraph',text:'Quick sense check: the same patient’s weight should have a smaller number in kilograms than in pounds. If you already have a measured weight in kilograms, use it directly. Confirm the unit and keep the calculator’s precision through intermediate steps.'},
    {type:'heading',text:'2. Find the dose before you work with the vial'},
    {type:'paragraph',text:'A fixed dose gives you the amount directly. For a weight-based dose, multiply the dosing weight in kg by the ordered amount per kg. The kg units cancel, leaving mg or mcg. Apply any maximum dose before calculating the volume.'},
    {type:'paragraph',text:'Read the units out loud. One milligram equals 1,000 micrograms. Changing mcg/kg to mg/kg without changing the number increases the dose a thousandfold. Keep fentanyl calculations in mcg when both the order and label use mcg.'},
    {type:'heading',text:'3. Convert the dose to mL using the concentration'},
    {type:'paragraph',text:'Volume to draw up = ordered dose ÷ concentration. Match the mass units first: divide mg by mg/mL, or mcg by mcg/mL. If the label gives an amount in the whole vial, divide that amount by the vial’s volume to get the concentration per mL.'},
    {type:'subheading',text:'Epinephrine for anaphylaxis: 0.3 mg IM'},
    {type:'paragraph',text:'The order is 0.3 mg IM. Your 1 mL vial is labeled 1 mg/mL, historically written 1:1,000. The whole vial contains 1 mg. Calculate 0.3 mg ÷ 1 mg/mL = 0.3 mL. The prescribed dose is in 0.3 mL of solution from that vial. The anaphylaxis mini-lecture covers the clinical context.'},
    {type:'subheading',text:'Diltiazem (Cardizem): a 10 mg order'},
    {type:'paragraph',text:'Your order is 10 mg and the vial is labeled 25 mg in 5 mL. That’s 5 mg/mL. Calculate 10 mg ÷ 5 mg/mL = 2 mL. You can also write it as (10 mg ÷ 25 mg) × 5 mL = 2 mL. Multiply back to check: 2 mL × 5 mg/mL = 10 mg.'},
    {type:'subheading',text:'Ketamine for pain: 0.25 mg/kg'},
    {type:'paragraph',text:'The 2026 Ohio adult EMS pain guideline includes 0.25 mg/kg, with a 25 mg initial maximum. For an 80 kg patient, 80 kg × 0.25 mg/kg = 20 mg. With a 50 mg/mL vial, 20 mg ÷ 50 mg/mL = 0.4 mL to withdraw from stock. Follow the applicable route and dilution instructions to prepare the final dose. The ketamine product label describes 2 mg/kg IV in the context of induction of anesthesia.'},
    {type:'subheading',text:'Fentanyl for pain: 1 mcg/kg'},
    {type:'paragraph',text:'At the 1 mcg/kg rate used in the Ohio guideline, an 80 kg patient’s calculated dose is 80 mcg. The vial holds 100 mcg in 2 mL, so the concentration is 50 mcg/mL. Calculate 80 mcg ÷ 50 mcg/mL = 1.6 mL. The Ohio guideline caps the initial dose at 100 mcg. At 110 kg, the calculated 110 mcg would be capped at 100 mcg, or 2 mL from this vial.'},
    {type:'heading',text:'4. Convert a norepinephrine (Levophed) order to a pump rate'},
    {type:'paragraph',text:'Start with the finished infusion bag. A premixed bag labeled 4 mg in 250 mL contains 4,000 mcg in 250 mL, or 16 mcg/mL. If the order is in mcg/min and the pump requires mL/hr, divide by the bag concentration and multiply by 60 min/hr.'},
    {type:'paragraph',text:'At an ordered rate of 8 mcg/min, 8 mcg/min ÷ 16 mcg/mL = 0.5 mL/min. Then 0.5 mL/min × 60 min/hr = 30 mL/hr. To check it backward, 30 mL/hr × 16 mcg/mL ÷ 60 min/hr = 8 mcg/min.'},
    {type:'paragraph',text:'Use 4–30 mcg/min as the span for this math exercise. These values illustrate the calculation with a 16 mcg/mL bag. Use the authorized starting dose, target, titration instructions, and limits in your service’s protocol.'},
    {type:'list',items:[
      '4 mcg/min × 60 ÷ 16 = 15 mL/hr.',
      '8 mcg/min × 60 ÷ 16 = 30 mL/hr.',
      '16 mcg/min × 60 ÷ 16 = 60 mL/hr.',
      '30 mcg/min × 60 ÷ 16 = 112.5 mL/hr.'
    ]},
    {type:'paragraph',text:'If the bag changes to 8 mg in 250 mL, the concentration is 32 mcg/mL and the same 8 mcg/min order takes 15 mL/hr. Confirm the bag concentration and pump units at every change. For an order in mcg/kg/min, first multiply by the ordered dosing weight in kg to get mcg/min.'},
    {type:'heading',text:'Try these before opening the answers'},
    {type:'reveal',prompt:'Convert 132 lb to kg. Then convert 25 kg to lb.',answer:'132 ÷ 2.2 = 60 kg. Going the other direction, 25 × 2.2 = 55 lb.'},
    {type:'reveal',prompt:'You need 0.3 mg of epinephrine IM. The vial holds 1 mL at 1 mg/mL. How many mL do you draw up?',answer:'0.3 mg ÷ 1 mg/mL = 0.3 mL. The entire 1 mL vial contains 1 mg.'},
    {type:'reveal',prompt:'A 132 lb adult has a fentanyl order for 1 mcg/kg. Your vial contains 100 mcg in 2 mL. What are the dose and volume?',answer:'132 lb ÷ 2.2 = 60 kg. Then 60 kg × 1 mcg/kg = 60 mcg. The vial is 50 mcg/mL, so 60 mcg ÷ 50 mcg/mL = 1.2 mL.'},
    {type:'reveal',prompt:'Norepinephrine is ordered at 12 mcg/min. The bag contains 8 mg in 250 mL. What is the pump rate?',answer:'8 mg = 8,000 mcg. Divide by 250 mL to get 32 mcg/mL. Then 12 mcg/min ÷ 32 mcg/mL × 60 min/hr = 22.5 mL/hr.'},
    {type:'heading',text:'Say the units out loud'},
    {type:'paragraph',text:'Before drawing up a medication in lab, tell your partner the weight and unit, the order, your calculated dose and any maximum, the concentration on the label, and the final volume or pump rate. Write 0.5 mL with the leading zero. Write 5 mg without a trailing zero. If you can’t explain where a number or unit came from, stop and trace it back.'}
  ],
  refs:[
    ['https://nvlpubs.nist.gov/nistpubs/hb/2026/NIST.HB.44-2026.pdf','NIST Handbook 44, Appendix C: weight conversions'],
    ['https://www.ncbi.nlm.nih.gov/books/NBK493162/','NCBI Bookshelf: dose calculation methods and unit conversions'],
    ['https://www.ismp.org/system/files/resources/2024-04/ISMP_ErrorProneAbbreviation_List.pdf','ISMP: error-prone abbreviations and dose designations'],
    ['https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=1d89cba4-432b-4a98-8969-5a019dced8d1','DailyMed: Adrenalin, 1 mg/mL'],
    ['https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=734beeef-3968-4137-af2c-276e8a9317df','DailyMed: diltiazem, 5 mg/mL'],
    ['https://dam.assets.ohio.gov/image/upload/ems.ohio.gov/links/ems_Guidelines-Procedures-Manual.pdf','Ohio 2026 Adult EMS Guidelines and Procedures Manual: Pain Management'],
    ['https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=14e8f864-8b8a-4e7e-8439-e510d3107063','DailyMed: Ketalar, strengths and induction dosing'],
    ['https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=bfa8018a-4cbc-434b-e09e-782872b0340a','DailyMed: fentanyl citrate, 100 mcg in 2 mL'],
    ['https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ddbef60d-c20a-4ada-928f-e87074c08a54','DailyMed: norepinephrine premixes, 16 and 32 mcg/mL']
  ]
};
