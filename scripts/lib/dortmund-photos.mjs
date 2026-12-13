import {JSDOM} from 'jsdom';
import {execFileSync} from 'node:child_process';
import {copyFileSync,writeFileSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';

export function photoQueue(html, previous = "") {
  const document = new JSDOM(html).window.document;
  const dishes = new Map();
  for (const card of document.querySelectorAll('details.dish')) {
    const title = card.querySelector('summary').firstChild.textContent.trim();
    const {recipeKey:key,sourceId:id} = card.dataset;
    if (card.hasAttribute("data-legacy-photo")) continue;
    if (!/^[a-f0-9]{64}$/.test(key)) throw new Error('Invalid recipe key');
    dishes.set(key,{title,key,id,url:card.querySelector('.source-attribution a')?.href,
      ingredients:[...card.querySelectorAll('p')].map(p=>p.textContent),
      steps:[...card.querySelectorAll('ol li')].map(li=>li.textContent)});
  }
  const known = new Set([...previous.matchAll(/data-recipe-key="([a-f0-9]{64})"/g)].map(m=>m[1]));
  const priority = dish => (known.has(dish.key) ? 0 : 2) + Number(!!dish.id);
  return [...dishes.values()].sort((a,b)=>priority(b)-priority(a));
}

export function preparePhotos(html,{cache,output,preview,skill,limit,previous,batch=false}) {
  const queue = photoQueue(html,previous);
  const readCache = count => JSON.parse(execFileSync(process.env.MEAL_PYTHON || 'python3',
    [join(skill,'scripts/photos.py'),cache,String(count)],{input:JSON.stringify(queue),maxBuffer:8000000}));
  let {records,failures} = readCache(batch ? 0 : limit);
  if (batch) {
    const cached = new Set([...records.map(r=>r.recipeKey),...failures.map(r=>r.key)]);
    const pending = queue.filter(d=>!cached.has(d.key));
    if (pending.length) {
      writeFileSync(join(output,'photo-queue.json'),JSON.stringify({pending}));
      let error = false;
      try {
        execFileSync(process.env.MEAL_PYTHON || 'python3',[join(skill,'scripts/photo_batch.py'),output,cache],{stdio:'inherit'});
      } catch { error = true; }
      ({records,failures}=readCache(0));
      if (error) failures.push({error:'batch-incomplete'});
    }
  }
  const keys = new Set();
  for (const record of records) {
    const key = record.recipeKey;
    const name = key+'.jpg';
    copyFileSync(join(cache,name),join(preview,'photos',name));
    if (createHash('sha256').update(readFileSync(join(preview,'photos',name))).digest('hex')!==record.sha256)
      throw new Error('Image changed during copy');
    keys.add(key);
    html = html.replaceAll('data-recipe-key="'+key+'"','data-recipe-key="'+key+'" data-photo="'+key+'"');
  }
  const pending = queue.filter(d=>!keys.has(d.key));
  writeFileSync(join(output,'photo-queue.json'),JSON.stringify({pending,failures},null,2));
  const graph = {'@context':{'@vocab':'https://choi01.com/mohemeokji/schema#',sourceUrl:{'@type':'@id'}},
    '@graph':records.map(r=>({...r,'@id':'urn:sha256:'+r.sha256,'@type':'RecipeImage',
      recipe:{'@id':'urn:sha256:'+r.recipeKey}}))};
  const data = JSON.stringify(graph,null,2);
  writeFileSync(join(output,'recipe-images.jsonld'),data);
  return {html,summary:{attached:records.length,pending:pending.length,failed:failures.length,
    review:records.filter(r=>r.review!=='approved').length,graphSha256:createHash('sha256').update(data).digest('hex')}};
}
