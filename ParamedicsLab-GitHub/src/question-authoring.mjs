export const levelLabels = {emt:'EMT', aemt:'Advanced EMT', paramedic:'Paramedic'};
const questionColumns = ['type','prompt','choices','answer','rationale','scenario','findings'];
const mediaColumns = ['image','image_alt','audio'];
export const columns = [...questionColumns,...mediaColumns];
export function validateTestLength(count){
  if(count<30 || count>80) throw new Error('Practice tests need 30–80 questions. This bank has '+count+'.');
}

export const maxMediaBytes = 25 * 1024 * 1024;
const imageExtensions = new Set(['jpg','jpeg','png','gif','webp','avif']);
const audioExtensions = new Set(['mp3','wav','m4a','ogg']);

function validMediaName(name,extensions){
  return typeof name==='string' && /^[\p{L}\p{N}][\p{L}\p{N}\p{M} ._()-]{0,127}$/u.test(name)
    && extensions.has(name.split('.').at(-1).toLowerCase()) && name.includes('.');
}

export function bankMediaFiles(bank){
  return [...new Set(bank.questions.flatMap(({image,audio})=>[image,audio]).filter(Boolean))];
}

const isText = value => typeof value === 'string' && value.trim().length > 0;
const requireValid = (test,message) => { if(!test) throw new Error(message); };

export function validateBank(bank){
  requireValid(bank?.schemaVersion === 1, 'Choose a question bank exported by the workshop.');
  requireValid(typeof bank.slug === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(bank.slug) && bank.slug.length <= 80,
    'Use a short URL name with lowercase letters, numbers, and hyphens.');
  requireValid(isText(bank.title) && isText(bank.description), 'Enter a bank title and a short description.');
  requireValid(Object.hasOwn(levelLabels,bank.level), 'Choose EMT, Advanced EMT, or Paramedic.');
  requireValid(Array.isArray(bank.questions) && bank.questions.length > 0, 'Add at least one question.');
  const caseCounts = new Map();
  let lastScenario = '';
  for(const [index,question] of bank.questions.entries()){
    const location = 'Question '+(index+1)+'. ';
    requireValid(question && ['single','multiple','order'].includes(question.type), location+'Use single, multiple, or order.');
    requireValid(isText(question.q) && isText(question.rationale), location+'Enter a prompt and a rationale.');
    requireValid(Array.isArray(question.options) && question.options.length >= 2 && question.options.length <= 8
      && question.options.every(isText) && new Set(question.options.map(option=>option.trim().toLowerCase())).size === question.options.length,
    location+'Enter two to eight different choices.');
    requireValid(Array.isArray(question.answer) && question.answer.every(answer=>question.options.includes(answer))
      && new Set(question.answer).size === question.answer.length, location+'Answers must refer to different choices in this question.');
    const {type,answer,options} = question;
    const countMatches = type==='single' ? answer.length===1 : type==='multiple' ? answer.length>=2 : answer.length===options.length;
    requireValid(countMatches,location+({single:'Mark exactly one correct answer.',multiple:'Mark at least two correct answers.',order:'List every choice once in its correct order.'}[type]));
    const {image='',imageAlt='',audio=''} = question;
    requireValid(image==='' || validMediaName(image,imageExtensions),location+'Use an image filename ending in JPG, PNG, GIF, WebP, or AVIF.');
    requireValid(audio==='' || validMediaName(audio,audioExtensions),location+'Use an audio filename ending in MP3, WAV, M4A, or OGG.');
    requireValid(typeof imageAlt==='string' && (image ? isText(imageAlt) : !imageAlt),location+'Include a short image description only when an image is attached.');
    const scenario = question.scenario ?? '';
    const findings = question.findings ?? '';
    requireValid(typeof scenario==='string' && typeof findings==='string' && (!findings || scenario),
      location+'Add a scenario name when you include a finding.');
    if(scenario){
      requireValid(!caseCounts.has(scenario) || lastScenario===scenario,location+'Keep rows for the same scenario together.');
      caseCounts.set(scenario,(caseCounts.get(scenario) ?? 0)+1);
    }
    lastScenario=scenario;
  }
  for(const [scenario,count] of caseCounts){
    requireValid(count>=2,'Scenario “'+scenario+'” needs at least two steps.');
  }
  return bank;
}

function readRows(text){
  const source = text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').trimEnd();
  const delimiter = source.split('\n',1)[0].includes('\t') ? '\t' : ',';
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  let afterQuote = false;
  for(let index=0;index<source.length;index++){
    const character = source[index];
    if(quoted){
      if(character === '"' && source[index+1] === '"'){
        field += '"';
        index++;
      }else if(character === '"'){
        quoted = false;
        afterQuote = true;
      }else{
        field += character;
      }
      continue;
    }
    if(character === delimiter || character === '\n'){
      row.push(field.trim());
      field = '';
      afterQuote = false;
      if(character === '\n'){
        if(row.some(Boolean)) rows.push(row);
        row = [];
      }
    }else{
      requireValid(!afterQuote,'Row '+(rows.length+1)+'. Expected a separator after the closing quote.');
      if(character === '"' && !field){
        quoted = true;
      }else{
        field += character;
      }
    }
  }
  requireValid(!quoted,'Row '+(rows.length+1)+'. A quoted cell was never closed.');
  row.push(field.trim());
  if(row.some(Boolean)) rows.push(row);
  return rows;
}

export function compileBank({title,slug,level,description},text){
  const [headerRow=[], ...rows] = readRows(text);
  const header = headerRow.map(column=>column.toLowerCase());
  const extraColumns = header.slice(questionColumns.length);
  requireValid(questionColumns.every((column,index)=>header[index]===column)
    && extraColumns.every(column=>mediaColumns.includes(column)) && new Set(extraColumns).size===extraColumns.length,
    'Include the original column headers in order, followed by any of image, image_alt, and audio.');
  const questions = rows.map((row,index)=>{
    requireValid(row.length<=header.length,'Row '+(index+2)+'. Extra columns found. Put CSV cells containing commas in quotes, or paste directly from a spreadsheet.');
    const [type,q,choices,correct,rationale,scenario='',findings=''] = row;
    const options = (choices ?? '').split('|').map(option=>option.trim());
    const keys = (correct ?? '').trim().toUpperCase().split(/[\s,>]+/).filter(Boolean);
    requireValid(keys.length && keys.every(key=>/^[A-H]$/.test(key) && key.charCodeAt(0)-65 < options.length),
      'Row '+(index+2)+'. Use choice letters, such as A, A,C, or B>A>C.');
    const question = {type:(type ?? '').toLowerCase(),q,options,answer:keys.map(key=>options[key.charCodeAt(0)-65]),rationale,scenario,findings};
    const image = row[header.indexOf('image')];
    const imageAlt = row[header.indexOf('image_alt')];
    const audio = row[header.indexOf('audio')];
    if(image) question.image = image;
    if(imageAlt) question.imageAlt = imageAlt;
    if(audio) question.audio = audio;
    return question;
  });
  const urlName = slug.trim() || title.trim().toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'')
    .replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  return validateBank({schemaVersion:1,title:title.trim(),slug:urlName,level,description:description.trim(),questions});
}

const sampleRows = [
  ['single','Which part of SBAR contains the relevant history?','Situation | Background | Assessment | Recommendation','B','Background gives the listener the history needed to understand the situation.','',''],
  ['multiple','Which details anchor an onset timeline?','Last known baseline | First symptom | Favorite food | Time of first observation','A,B,D','Record what happened, who observed it, and when. Distinguish discovery from onset.','',''],
  ['single','What detail should you confirm about the timeline?','When they were last at baseline | Their preferred pharmacy | Their insurance company','A','A discovery time and a last known baseline are different events.','Two witness accounts','A witness found the patient seated at noon. They last spoke normally at 11 a.m.'],
  ['order','Put these reported events in chronological order.','A second witness noticed a change at 11:40 | A witness found the patient at noon | The patient was speaking normally at 11','C>A>B','The timeline runs from the last known baseline to the first observed change, then discovery.','Two witness accounts','A second witness provides an observation at 11:40 a.m.']
];
export const sampleCSV = [columns,...sampleRows].map(row=>columns.map((_,index)=>row[index] ?? '').map(cell=>'"'+cell.replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n';
