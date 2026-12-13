// Test the exact static preview in isolated Chromium contexts. No personal profile or external traffic.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdirSync,writeFileSync,existsSync,readdirSync} from 'node:fs';
import {homedir} from 'node:os';
import {resolve,join} from 'node:path';
const {chromium}=createRequire(resolve('package.json'))('playwright-core');
const [url,output,expected]=process.argv.slice(2);
assert(/^http:\/\/127\.0\.0\.1:\d+$/.test(url) && /^[a-f0-9]{64}$/.test(expected));
assert(output && !resolve(output).startsWith(resolve('public')));
mkdirSync(output,{mode:0o700});
const base=url+'/mohemeokji/';
const json=async path=>{const r=await fetch(base+'data/'+path);assert(r.ok);return r.json()};
const pointer=await json('current.json');
assert.equal(pointer.snapshotId,expected);
const manifest=await json(pointer.manifestPath);
assert.equal(manifest.snapshotId,expected);
function executable(){
 if(process.env.MEAL_CHROMIUM)return process.env.MEAL_CHROMIUM;
 if(process.platform!=='darwin'||existsSync(chromium.executablePath()))return undefined;
 const cache=join(homedir(),'Library/Caches/ms-playwright');
 if(!existsSync(cache))return undefined;
 const arch=process.arch==='arm64'?'arm64':'x64';
 return readdirSync(cache).filter(dir=>/^chromium_headless_shell-\d+$/.test(dir)).sort().reverse()
   .map(dir=>join(cache,dir,'chrome-headless-shell-mac-'+arch,'chrome-headless-shell')).find(existsSync);
}
const browser=await chromium.launch({executablePath:executable()});
const results=[],issues=[],network=[],log=[];
const primary=manifest.locations.filter(loc=>loc.recipeCount>0).sort((a,b)=>b.recipeCount-a.recipeCount);
const deep=primary.find(loc=>loc.store==='Netto') || primary[0];
assert(deep,'No location with recipes to verify');
const save=()=>writeFileSync(join(output,'browser-report.json'),JSON.stringify({expected,browser:browser.version(),results,issues,network,log},null,2));
const detail=/\/recipes\/\d+\.[0-9a-f]+\.json$/;
async function check(ref,width,height){
 const page=await browser.newPage({viewport:{width,height},locale:'ko-KR',timezoneId:'Europe/Berlin'});
 const id=ref.store.replaceAll(' ','-')+'-'+width;
 const zero=ref.recipeCount===0;
 let fault=false;
 const paths=[];
 page.setDefaultTimeout(4500);
 page.on('pageerror',e=>issues.push([id,e.message]));
 page.on('console',m=>{if(['warning','error'].includes(m.type())){log.push([id,m.type(),m.text(),fault]);if(m.type()==='error'&&!fault)issues.push([id,m.text()]);}});
 page.on('response',r=>{if(!r.ok()&&r.status()!==304&&!fault)issues.push([id,r.status(),r.url()])});
 await page.route('**/*',route=>{
  const u=new URL(route.request().url()),path=u.pathname;
  paths.push(path);network.push([id,path,fault]);
  if(u.origin!==url||/\.csv$|private|review-queue/.test(path)||path.includes('/locations/')&&!path.endsWith(ref.path)){
   issues.push([id,'unexpected request',path]);return route.abort();
  }
  if(fault&&detail.test(path))return route.fulfill({status:503,body:'QA'});
  return route.continue();
 });
 const l=s=>page.locator(s).first();
 const click=s=>l(s).click();
 const snap=name=>page.screenshot({path:join(output,id+'-'+name+'.png')});
 try{
  const args=new URLSearchParams({postcode:ref.postcode,store:ref.store,branch:ref.branchId,date:manifest.weekStart});
  await page.goto(base+'?'+args,{waitUntil:'networkidle'});
  assert.equal(await l('#storeSelect').inputValue(),ref.store);
  assert.equal(await l('#mealDate').inputValue(),manifest.weekStart);
  assert(paths.includes('/mohemeokji/data/'+ref.path));
  assert(!paths.some(path=>detail.test(path)));
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow');
  await snap('initial');
  if(width<900){
   for(const name of ['week','shop','recipes']){
    await click('[data-mobile-target="'+name+'"]');
    assert.equal(await l('body').getAttribute('data-mobile-view'),name);
    await snap(name);
   }
  }
  if(width===1280){
   for(const mode of ['value','nutrition','diet','balanced']){
    const input=l('input[name=recommendationMode][value="'+mode+'"]');
    if(!await input.isDisabled()){
     await input.check();await page.waitForLoadState('networkidle');assert(await input.isChecked());
    }else assert(zero || (await l('[data-mode-status="'+mode+'"]').innerText()).length>0);
    for(const moment of ['점심','저녁']){
     const btn=l('[data-moment="'+moment+'"]');
     if(await btn.isEnabled()){await btn.click();assert.equal(await btn.getAttribute('aria-pressed'),'true');}
    }
   }
   if(zero){
    assert.equal(await page.locator('.slot .meal-card').count(),0);
    assert.match(await l('#sourceCheck').innerText(),/일부수집|미공개|접근실패|지점없음|미수집/);
   }else if(ref===deep){
    await click('#autoPlan');
    await l('.slot .meal-card').waitFor();
    await click('#clearPlan');
    const card=l('.menu-item'),slot=l('.slot');
    const title=await card.locator('.menu-title').innerText();
    await card.locator('.menu-title').dragTo(slot);
    await slot.locator('.meal-card-title').waitFor();
    assert.equal(await slot.locator('.meal-card-title').innerText(),title);
    await slot.locator('[data-replace-slot]').click();
    assert.notEqual(await slot.locator('.meal-card-title').innerText(),title);
    await slot.locator('[data-clear-slot]').click();
    assert.equal(await slot.locator('.meal-card').count(),0);
    await slot.locator('[data-pick-slot]').click();
    await click('[data-add-menu]');
    await slot.locator('.meal-card-title').waitFor();
    await snap('manual');
    await slot.locator('.detail-trigger').click();
    await l('#addShoppingItems:enabled').waitFor();
    assert.match(await l('#recipeSource').getAttribute('href'),/^https:\/\/www\.10000recipe\.com\/recipe\/\d+/);
    await click('#addShoppingItems');
    if(await l('#closeDetail').isVisible())await click('#closeDetail');
    const key=await page.evaluate(()=>[...document.querySelectorAll('[data-pantry-key]')].map(e=>e.dataset.pantryKey).find(k=>[...document.querySelectorAll('[data-grocery-key]')].some(e=>e.dataset.groceryKey===k)));
    assert(key,'no common pantry and grocery item');
    const pantry=l('[data-pantry-key="'+key+'"]');
    await click('#pantryEditor summary');
    await pantry.check();
    await click('[data-context-target=shop]');
    assert.equal(await page.locator('[data-grocery-key="'+key+'"]').count(),0);
    await click('#groceryPending summary');
    const item=l('#groceryPending [data-grocery-key]');
    const itemKey=await item.getAttribute('data-grocery-key');
    await item.click();
    await snap('shop');
    await page.reload({waitUntil:'networkidle'});
    assert(await pantry.isChecked());
    await click('[data-context-target=shop]');
    assert(await l('[data-grocery-key="'+itemKey+'"]').isChecked());
    await click('[data-context-target=plan]');
    await page.evaluate(previous=>{
     const k=Object.keys(localStorage).find(k=>k.startsWith('choi01-today-meal-plan:'));
     const plan=JSON.parse(localStorage[k]);plan.snapshotId=previous;localStorage[k]=JSON.stringify(plan);
    },manifest.previousSnapshot.snapshotId);
    await page.reload({waitUntil:'networkidle'});
    assert.equal(await slot.locator('.meal-card-title').innerText(),title);
    await click('#clearPlan');
    await click('#autoPlan');
    assert.equal(await page.locator('.slot .meal-card').count(),0,'explicit clears should remain manual');
    await page.reload({waitUntil:'networkidle'});
    fault=true;
    await click('.menu-item .detail-trigger');
    await page.getByText('레시피 상세를 열 수 없습니다',{exact:true}).first().waitFor();
    assert(await l('#addShoppingItems').isDisabled());
    assert(!await l('#recipeSource').isVisible());
    await snap('detail-error');
    await click('#closeDetail');
   }
   await click('[data-context-target=shop]');
   await click('[data-context-target=plan]');
  }
  results.push(id);
 }catch(e){await snap('failure');throw new Error(id+' '+e.stack);}
 finally{save();await page.close();}
}
try {
 for(const [w,h] of [[1280,900],[390,844],[320,844]])for(const location of manifest.locations)await check(location,w,h);
 assert.deepEqual(issues,[]);
 console.log('Verified',results.length,'store / viewport combinations');
} finally {await browser.close();save();}
