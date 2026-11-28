const query=(new URLSearchParams(location.search).get('q')||'').trim().slice(0,160);
const resources=JSON.parse(document.querySelector('#page-data').textContent);
const input=document.querySelector('#query');
const status=document.querySelector('#search-status');
const result=document.querySelector('#search-results');
input.value=query;
if(query){
  const terms=query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches=resources.filter(entry=>{
    const text=[entry.title,entry.category,entry.description,entry.type,entry.keywords].join(' ').toLowerCase();
    return terms.every(term=>text.includes(term));
  });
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
