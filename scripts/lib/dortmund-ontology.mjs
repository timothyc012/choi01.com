import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {generateOfferSnapshot} from '../generate-meal-offers.mjs';
import {discoverStoreRecipeCandidates, matchCandidate, offerIdentityKey} from '../find-store-recipe-candidates.mjs';
import {extractReviewEvidence} from '../verify-meal-reviews.mjs';
import {rankByQuality, selectStoreRecipes, sourceContentHash} from './select-store-recipes.mjs';
import registry from '../../data/mohemeokji/recipe-publication-registry.json' with {type:'json'};

const run = promisify(execFile);
const tenant = 'recipe-full';
const database = 'onto_personal';

async function fetchPage(id) {
  if (!/^\d{1,20}$/.test(id)) throw new Error('Invalid recipe ID');
  const {stdout} = await run('curl', ['-fsS','--max-time','15','https://www.10000recipe.com/recipe/'+id],
    {maxBuffer:4*1024*1024});
  return stdout;
}

// The original hash is checked by selectStoreRecipes. Old offer IDs and ratings
// are deliberately discarded, even when reusing an approved private export.
function rebind(candidate, offers) {
  const identityKeys = candidate.matches.filter(m=>m.relation==='exact-ingredient').map(m=>m.offerIdentityKey);
  const matches = offers.map(offer=>matchCandidate({...candidate,identityKeys},offer)).filter(Boolean);
  return {...candidate,matches,reviewCount:null,rating:null,ratingNumber:null};
}

function measured(label) {
  const normalized = label.trim().replace(/(\d+)\s*\/\s*(\d+)(?=\s*(개|대|컵|큰술|작은술|장)$)/,
    (fraction, numerator, denominator) => ({'1/2':'½','1/3':'⅓','1/4':'¼'}[numerator+'/'+denominator] || fraction));
  const parts = normalized.match(/^([^\d/¼⅓½]+?)\s*(\d+(?:\.\d+)?|[¼⅓½])\s*(g|ml|공기|큰술|작은술|개|캔|장|컵|팩|대|마리)$/);
  if (!parts || Number(parts[2]) === 0) return null;
  return parts[1].trim()+' '+parts[2]+parts[3];
}

function adapt(entry, candidate, productIds, evidence) {
  // Reuse only the approved paraphrase. No guessing missing weights, steps or yield.
  const minutes = entry.sourceTimeText?.match(/^(\d+)분$/);
  const labels = entry.detailIngredients.map(measured);
  const profile = entry.recommendationProfile;
  if (!minutes || Number(minutes[1])<1 || entry.sourceServingText!=='2인분' ||
      labels.some(label=>!label) || !['main','breakfast'].includes(profile.kind)) return null;
  const primary = candidate.matches.find(match=>entry.offerIds.includes(match.offerId)
    && labels.some(label=>label.startsWith(match.ingredientLabel+' ')));
  if (!primary) return null;
  const main = productIds.get(primary.offerId);
  const index = labels.findIndex(label=>label.startsWith(primary.ingredientLabel+' '));
  const key = Number(entry.sourceRecipeId.slice(-5));
  return {
    main, title:entry.title, day:key%7,
    meal:profile.kind==='breakfast'?'아침':key%2?'점심':'저녁',
    cuisine:'원문 추천', kind:'more', minutes:Number(minutes[1]),
    ingredients:[{product:main,text:labels[index]}], extras:labels.filter((_,i)=>i!==index),
    steps:entry.steps,
    source:{id:entry.sourceRecipeId, url:entry.sourceUrl, title:entry.sourceTitle, author:entry.sourceAuthor,
      hash:entry.sourceContentHash, checkedAt:evidence.checkedAt, reviewCount:evidence.reviewCount,
      rating:evidence.ratingValue, changes:'원문 2인분 기준 · 승인된 한국어 요약과 단위 표기 정리'}
  };
}

export async function collectOntology(selected, {sourceExport, db=database, readPage=fetchPage}={}) {
  const report = {database,tenant,mode:sourceExport?'export':'live',candidates:0,review:[],verified:[],missingIdentity:[]};
  const rows = [...selected.values()];
  const ids = [...selected.keys()];
  const {offers} = generateOfferSnapshot(rows);
  const productIds = new Map(offers.map(o=>[o.offerId,ids[o.sourceRow-2]]));
  const mapped = new Set(productIds.values());
  report.missingIdentity = ids.filter(id=>!mapped.has(id));
  if (!offers.length) return {recipes:[],report:{...report,status:'no-mapped-offers'}};
  let candidates;
  if (sourceExport) {
    if (sourceExport.database!==database || sourceExport.tenant!==tenant || !Array.isArray(sourceExport.candidates)
        || sourceExport.candidates.length>5000 || !Number.isFinite(Date.parse(sourceExport.generatedAt))) {
      throw new Error('Expected a dated onto_personal / recipe-full export (at most 5000 candidates)');
    }
    report.exportedAt = sourceExport.generatedAt;
    candidates = sourceExport.candidates;
  } else {
    try {
      const discovered = await discoverStoreRecipeCandidates({offers,db,tenant});
      candidates = discovered.candidates;
      report.zeroCandidateIdentities = discovered.zeroCandidateIdentities;
    } catch (error) {
      // Driver messages may contain private connection or query parameters.
      return {recipes:[],report:{...report,status:'source-unavailable',candidates:null,code:error.code || 'read-failed'}};
    }
  }
  report.candidates = candidates.length;
  const relevantKeys = new Set(offers.map(offer => offerIdentityKey(offer.identity)));
  const approved = [];
  for (const raw of candidates) {
    const id = raw.sourceRecipeId;
    if (!/^\d{1,20}$/.test(id) || !Array.isArray(raw.matches)) continue;
    if (!raw.matches.some(m => m.relation==='exact-ingredient' && relevantKeys.has(m.offerIdentityKey))) continue;
    const hash = sourceContentHash(raw);
    if (!registry.recipes[[id,hash,registry.transformVersion].join('|')]?.approved) {
      report.review.push({id,hash,title:raw.title,reason:'needs-editorial-review'});
      continue;
    }
    const candidate = rebind(raw,offers);
    if (candidate.matches.length) approved.push(candidate);
  }
  const byId = new Map(approved.map(c=>[c.sourceRecipeId,c]));
  const branches = new Map(offers.map(o=>[o.branchId,o]));
  const checked = new Map();
  const ready = [];
  for (const store of branches.values()) {
    const {recipes,coverage} = selectStoreRecipes({store,offers,candidates:approved,registry});
    for (const held of coverage.heldForReview) {
      if (held.reason!=='no-exact-store-offer') report.review.push({...held,branch:store.branchId});
    }
    for (const entry of recipes) {
      const id = entry.sourceRecipeId;
      const candidate = byId.get(id);
      if (!checked.has(id)) {
        let evidence;
        try {
          const html = await readPage(id);
          evidence = extractReviewEvidence(html,{sourceRecipeId:id,sourceTitle:entry.sourceTitle},candidate);
        } catch {
          evidence = {status:'unverified',reason:'source-unavailable'};
        }
        checked.set(id,evidence);
      }
      const evidence = checked.get(id);
      if (evidence.status!=='verified' || !(evidence.reviewCount>=1) || !Number.isFinite(evidence.ratingValue)) {
        report.review.push({id,reason:evidence.reason || 'missing-feedback',branch:store.branchId});
        continue;
      }
      const recipe = adapt(entry,candidate,productIds,evidence);
      report.verified.push({...evidence,sourceContentHash:entry.sourceContentHash,branch:store.branchId,offerIds:entry.offerIds});
      if (!recipe) {
        report.review.push({id,reason:'servings-measures-or-meal-kind'});
        continue;
      }
      ready.push({...candidate,reviewCount:evidence.reviewCount,ratingNumber:evidence.ratingValue,recipe});
    }
  }
  const ranked = rankByQuality(ready).map(row=>row.recipe);
  report.status = ranked.length ? 'matched' : 'no-eligible-sources';
  return {recipes:ranked, report};
}
