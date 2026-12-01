const query=(new URLSearchParams(location.search).get('q')||'').trim().slice(0,160);
const resources=JSON.parse(document.querySelector('#page-data').textContent);
const input=document.querySelector('#query');
const status=document.querySelector('#search-status');
const result=document.querySelector('#search-results');
input.value=query;
function normalize(text) {
  return text.toLowerCase().normalize('NFKC')
    .replace(/[^\p{L}\p{N}]+/gu,' ').trim()
    .replace(/\badvanced emt\b/g,'aemt')
    .replace(/\bekg\b/g,'ecg')
    .replace(/\bbefast\b/g,'be fast')
    .replace(/\bnihss\b/g,'nih stroke scale');
}

if(query){
  const phrase = normalize(query);
  const terms = phrase.split(' ').filter(Boolean);
  const matches = resources.flatMap(entry=>{
    const title = normalize(entry.title);
    const headings = normalize(entry.headings ?? '');
    const words = new Set(normalize([entry.title,entry.category,entry.description,entry.type,entry.keywords,entry.headings].join(' ')).split(' '));
    if(!terms.length || !terms.every(term=>words.has(term) || (term.length>=4 && [...words].some(word=>word.startsWith(term))))) return [];
    const score = (title===phrase ? 20 : 0) + (title.includes(phrase) ? 8 : 0)
      + (headings.includes(phrase) ? 2 : 0) + terms.filter(term=>title.split(' ').includes(term)).length;
    return [{entry,score}];
  }).sort((left,right)=>right.score-left.score).map(({entry})=>entry);
  status.textContent=matches.length ? matches.length+' result'+(matches.length===1?'':'s')+' for “'+query+'”' : 'No results for “'+query+'”. Try a topic like breathing or assessment.';
  for(const item of matches){
    const link=document.createElement('a');
    link.href=item.url;
    link.className='search-result';
    const type=document.createElement('span');
    type.className='tag';
    type.textContent=item.type;
    const title=document.createElement('h2');
    title.textContent=item.title;
    const description=document.createElement('p');
    description.textContent=item.description;
    link.append(type,title,description);
    result.append(link);
  }
}
