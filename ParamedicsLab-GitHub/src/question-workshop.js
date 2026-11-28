import {compileBank} from './question-authoring.mjs';
import {renderBankQuestions} from './bank-markup.mjs';
import {mountBank} from './bank-player.js';

const form = document.querySelector('#question-workshop');
const data = form.elements.namedItem('rows');
const file = document.querySelector('#question-file');
const feedback = document.querySelector('#workshop-status');
const preview = document.querySelector('#workshop-preview');
const download = document.querySelector('#download-bank');
const example = document.querySelector('#use-example');
const {sampleCSV} = JSON.parse(document.querySelector('#page-data').textContent);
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
  feedback.textContent = '';
}

form.addEventListener('input',saveDraft);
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
    bank = compileBank({title,slug,description,level},rows);
    preview.innerHTML = renderBankQuestions(bank.questions,escape);
    mountBank(preview,bank.questions);
    preview.hidden = false;
    download.disabled = false;
    feedback.textContent = bank.questions.length+' questions validated. Bank filename: '+bank.slug+'.json';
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
