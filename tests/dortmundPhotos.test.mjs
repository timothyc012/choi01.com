import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdtempSync,mkdirSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {photoQueue,preparePhotos} from '../scripts/lib/dortmund-photos.mjs';

const key = 'a'.repeat(64);
const card = (hash,extra='') => '<details class="dish" data-recipe-key="'+hash+'" '+extra+
  '><summary>요리 <small>마트</small></summary><p>감자</p><ol><li>썰기</li></ol></details>';

test('new menus first, ignore version-pinned legacy images, deduplicate recipe keys',()=>{
  const existing = card(key,'data-source-id="15"');
  const fresh = card('b'.repeat(64));
  const queue = photoQueue(existing+fresh+fresh+card('c'.repeat(64),'data-legacy-photo="0"'),existing);
  assert.deepEqual(queue.map(r=>r.key),['b'.repeat(64),key]);
  assert.throws(()=>photoQueue(card('../unsafe')));
});

test('photo reuse is digest-bound, graph carries source ID, corrupt files stay private',t=>{
  const output = mkdtempSync(join(tmpdir(),'meal-photos-'));
  t.after(()=>rmSync(output,{recursive:true,force:true}));
  const cache=join(output,'cache');
  mkdirSync(cache);
  mkdirSync(join(output,'photos'));
  const opts={output,cache,skill:resolve('docs/skills/mohemeokji-weekly'),preview:output,limit:0};
  const image = join(cache,key+'.jpg');
  writeFileSync(image,'bytes');
  writeFileSync(join(cache,key+'.json'),JSON.stringify({recipeKey:key,review:'pending',
    sha256:createHash('sha256').update('bytes').digest('hex')}));
  const html = card(key,'data-source-id="42"')+card('b'.repeat(64));
  const result = preparePhotos(html,opts);
  assert.equal(result.summary.attached,1);
  assert.equal(result.summary.review,1);
  assert.equal(result.summary.pending,1);
  assert.ok(result.html.includes('data-photo="'+key+'"'));
  assert.equal(JSON.parse(readFileSync(join(output,'recipe-images.jsonld')))['@graph'][0].sourceRecipeId,'42');
  writeFileSync(image,'changed');
  const invalid=preparePhotos(html,opts);
  assert.equal(invalid.summary.failed,1);
  assert.equal(invalid.html,html);
});
