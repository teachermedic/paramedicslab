import {compileBank,sampleCSV,bankMediaFiles,maxMediaBytes,validateTestLength} from './question-authoring.mjs';
import {renderBankQuestions} from './bank-markup.mjs';
import {mountBank} from './bank-player.js';

const form = document.querySelector('#question-workshop');
const data = form.elements.namedItem('rows');
const file = document.querySelector('#question-file');
const mediaInput = document.querySelector('#question-media');
const mediaStatus = document.querySelector('#question-media-status');
const mediaFiles = new Map();
const mediaURLs = new Map();
const feedback = document.querySelector('#workshop-status');
const preview = document.querySelector('#workshop-preview');
const download = document.querySelector('#download-bank');
const example = document.querySelector('#use-example');

const storageKey = 'paramedicslab-workshop-v1';
const properties = ['title','slug','description','level','rows'];
const escape = value => String(value).replace(/[&<>"']/g,character=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
let bank;

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) ?? '{}');
  for(const name of properties){
    if(typeof saved?.[name]==='string') form.elements.namedItem(name).value = saved[name];
  }
} catch {
  // File export and preview also work when browser storage is unavailable.
}
function saveDraft(){
  const draft = Object.fromEntries(properties.map(name=>[name,form.elements.namedItem(name).value]));
  try { localStorage.setItem(storageKey,JSON.stringify(draft)); } catch { /* Storage can be unavailable. */ }
  bank = undefined;
  download.disabled = true;
  preview.hidden = true;
  preview.replaceChildren();
  for(const url of mediaURLs.values()) URL.revokeObjectURL(url);
  mediaURLs.clear();
  feedback.textContent = '';
}

form.addEventListener('input',saveDraft);
mediaInput.addEventListener('change',()=>{
  for(const media of mediaInput.files) mediaFiles.set(media.name,media);
  mediaInput.value = '';
  saveDraft();
  mediaStatus.textContent = mediaFiles.size
    ? 'Selected '+mediaFiles.size+' file'+(mediaFiles.size===1?'':'s')+'. '+[...mediaFiles.keys()].join(', ') : '';
});
file.addEventListener('change',async ()=>{
  if(!file.files.length) return;
  try {
    data.value = await file.files[0].text();
    saveDraft();
    feedback.textContent = 'File loaded. Select Preview bank to validate it.';
  } catch {
    feedback.textContent = 'The file could not be read. You can paste your spreadsheet rows into the text box.';
  } finally {
    file.value = '';
  }
});
example.addEventListener('click',()=>{
  if(data.value.trim()){
    feedback.textContent = 'Download the example template to view it without replacing your current rows.';
    return;
  }
  if(!form.elements.namedItem('title').value) form.elements.namedItem('title').value = 'Timeline and Handoff';
  if(!form.elements.namedItem('description').value) form.elements.namedItem('description').value = 'Practice a clear report and build a timeline from witness accounts.';
  data.value = sampleCSV;
  saveDraft();
  feedback.textContent = 'Example loaded. Select Preview bank to try it.';
});
form.addEventListener('submit',event=>{
  event.preventDefault();
  saveDraft();
  try {
    const {title,slug,description,level,rows} = Object.fromEntries(new FormData(form));
    const validated = compileBank({title,slug,description,level},rows);
    const filenames = bankMediaFiles(validated);
    const missing = filenames.filter(name=>!mediaFiles.has(name));
    if(missing.length) throw new Error('Select these media files for the preview: '+missing.join(', ')+'.');
    const invalid = filenames.filter(name=>mediaFiles.get(name).size===0 || mediaFiles.get(name).size>maxMediaBytes);
    if(invalid.length) throw new Error('These files must be nonempty and no larger than 25 MiB: '+invalid.join(', ')+'.');
    for(const name of filenames) mediaURLs.set(name,URL.createObjectURL(mediaFiles.get(name)));
    preview.innerHTML = renderBankQuestions(validated.questions,escape,name=>mediaURLs.get(name));
    bank = validated;
    mountBank(preview,bank.questions);
    preview.hidden = false;
    try {
      validateTestLength(bank.questions.length);
      download.disabled = false;
    } catch(error) {
      feedback.textContent = 'Draft preview ready. '+error.message;
      return;
    }
    const mediaNote = filenames.length ? '. Copy the referenced files into question-banks/'+bank.slug+'/' : '';
    feedback.textContent = bank.questions.length+' questions validated. Bank filename: '+bank.slug+'.json'+mediaNote+'.';
  } catch(error) {
    feedback.textContent = error.message;
  }
});
download.addEventListener('click',()=>{
  if(!bank) return;
  const url = URL.createObjectURL(new Blob([JSON.stringify(bank,null,2)+'\n'],{type:'application/json'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = bank.slug+'.json';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
});
