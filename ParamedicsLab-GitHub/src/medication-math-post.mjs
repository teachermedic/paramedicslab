export const medicationMathPost = {
  slug:'ems-medication-math',
  title:'EMS Medication Math: Pounds, Kilograms, Doses, and Concentrations',
  summary:'Convert pounds and kilograms, work a weight-based dose, read a vial label, and check your own answers.',
  blocks:[
    {type:'paragraph',text:'You know the dose is 18 mg. Your syringe is marked in mL. How much do you draw up? You need one more piece of information from the label: how many milligrams are in each milliliter.'},
    {type:'paragraph',text:'Work in this order: convert the weight if needed, calculate the dose, then use the concentration to find the volume. All the medication orders and vial labels in the exercises below are fictional. Use your local protocol, actual product label, and medication checks in patient care.'},
    {type:'heading',text:'1. Convert pounds to kilograms and back'},
    {type:'paragraph',text:'One kilogram is about 2.2 pounds. For the exercises here, use 2.2. If your calculator or protocol specifies a conversion factor or rounding rule, use that in practice.'},
    {type:'list',items:[
      'Pounds to kilograms: divide by 2.2. Example: 154 lb ÷ 2.2 = 70 kg.',
      'Kilograms to pounds: multiply by 2.2. Example: 18 kg × 2.2 = 39.6 lb.'
    ]},
    {type:'paragraph',text:'A quick sense check: for the same patient, the number in kilograms should be smaller than the number in pounds. If you already have a measured weight in kilograms, use it directly. Confirm the unit before doing the math and keep the calculator’s precision through intermediate steps.'},
    {type:'heading',text:'2. Calculate how much medication the patient is supposed to receive'},
    {type:'paragraph',text:'A fixed dose gives you an amount directly, such as 18 mg. A weight-based dose gives you the amount per kilogram. Multiply the dosing weight in kg by the ordered mg/kg. The kg units cancel, leaving mg. Check the per-dose maximum when one applies.'},
    {type:'paragraph',text:'Worked example: a fictional order calls for 0.4 mg/kg per dose for a 33 lb patient, up to 8 mg per dose. Convert the weight: 33 lb ÷ 2.2 = 15 kg. Then calculate the dose: 15 kg × 0.4 mg/kg = 6 mg. Six milligrams is below the 8 mg maximum, so use 6 mg in the volume calculation.'},
    {type:'paragraph',text:'Read the whole order. “Per dose” and “per day” describe different amounts. If the drug is ordered in micrograms and the label is in milligrams, put both amounts in the same unit before dividing. One milligram equals 1,000 micrograms.'},
    {type:'heading',text:'3. Read the label, then calculate how many mL to draw up'},
    {type:'paragraph',text:'Say the fictional vial says 30 mg in 5 mL. That’s 30 mg in the whole vial. Divide 30 mg by 5 mL to get 6 mg/mL. Each milliliter contains 6 mg.'},
    {type:'list',items:[
      'If you already have mg/mL: volume in mL = required dose in mg ÷ concentration in mg/mL. An 18 mg dose at 6 mg/mL takes 3 mL.',
      'If the label gives a total amount and total volume: (required dose ÷ amount on label) × volume on label. For the same 18 mg dose, (18 mg ÷ 30 mg) × 5 mL = 3 mL.'
    ]},
    {type:'paragraph',text:'Check your result backward: 3 mL × 6 mg/mL = 18 mg. That’s the amount you meant to draw up. If the concentration doubles, the volume for the same dose should be half as large.'},
    {type:'heading',text:'Put it together: a maximum dose changes the volume'},
    {type:'list',ordered:true,items:[
      'Convert the weight. A 44 lb patient weighs 44 ÷ 2.2 = 20 kg.',
      'Calculate the fictional dose. At 0.6 mg/kg, 20 kg × 0.6 mg/kg = 12 mg.',
      'Apply the fictional per-dose maximum. The order caps the dose at 10 mg, so use 10 mg.',
      'Read the fictional label. The vial contains 25 mg in 5 mL, which is 5 mg/mL.',
      'Calculate and check. 10 mg ÷ 5 mg/mL = 2 mL. Multiplying back, 2 mL × 5 mg/mL = 10 mg.'
    ]},
    {type:'paragraph',text:'This is where concentration mix-ups matter. For the same dose, a 1 mg/mL product takes one tenth the volume of a 0.1 mg/mL product. Verify the actual concentration and route before preparing the medication. The anaphylaxis mini-lecture covers why it matters when you read an epinephrine label.'},
    {type:'heading',text:'Try these before opening the answers'},
    {type:'reveal',prompt:'Convert 176 lb to kg. Then convert 25 kg to lb.',answer:'176 ÷ 2.2 = 80 kg. Going the other direction, 25 × 2.2 = 55 lb.'},
    {type:'reveal',prompt:'A fictional order calls for 8 mg. The vial contains 20 mg in 5 mL. How many mL?',answer:'20 mg ÷ 5 mL = 4 mg/mL. Then 8 mg ÷ 4 mg/mL = 2 mL. Check: 2 mL × 4 mg/mL = 8 mg.'},
    {type:'reveal',prompt:'A 66 lb patient has a fictional order for 0.5 mg/kg with a 12 mg maximum. The vial is 4 mg/mL. What are the dose and volume?',answer:'66 lb ÷ 2.2 = 30 kg. The calculated dose is 15 mg, so apply the 12 mg maximum. Then 12 mg ÷ 4 mg/mL = 3 mL.'},
    {type:'reveal',prompt:'A fictional order calls for 250 micrograms. The label reads 0.5 mg/mL. How many mL?',answer:'250 micrograms ÷ 1,000 = 0.25 mg. Then 0.25 mg ÷ 0.5 mg/mL = 0.5 mL. Check: 0.5 mL × 0.5 mg/mL = 0.25 mg, or 250 micrograms.'},
    {type:'heading',text:'Say the units out loud'},
    {type:'paragraph',text:'Before drawing up a medication in lab, tell your partner the weight and its unit, the order, your calculated dose and any maximum, the concentration you read on the label, and the final volume. Write 0.5 mL with the leading zero. Write 5 mg without a trailing zero. If you can’t explain where a number or unit came from, stop and trace it back.'}
  ],
  refs:[
    ['https://nvlpubs.nist.gov/nistpubs/hb/2026/NIST.HB.44-2026.pdf','NIST Handbook 44, Appendix C: weight conversions'],
    ['https://www.ncbi.nlm.nih.gov/books/NBK493162/','NCBI Bookshelf: dose calculation methods and unit conversions'],
    ['https://www.ismp.org/system/files/resources/2024-04/ISMP_ErrorProneAbbreviation_List.pdf','ISMP: error-prone abbreviations and dose designations']
  ]
};
