#!/usr/bin/env node
import {createHash} from 'node:crypto';
import {execFileSync, spawn} from 'node:child_process';
import {homedir} from 'node:os';
import {renameSync,cpSync, existsSync, lstatSync, readdirSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, writeFileSync} from 'node:fs';
import {dirname, join, relative, resolve, sep} from 'node:path';
import {parseArgs} from 'node:util';
import {preparePhotos} from './lib/dortmund-photos.mjs';
import {collectOntology} from './lib/dortmund-ontology.mjs';
import {compileDortmundWeek, nextMonday, prepareDortmundInputs} from './lib/dortmund-week.mjs';

const {values} = parseArgs({options:{
  'batch-photos':{type:'boolean'}, archive:{type:'string'}, session:{type:'string'}, backup:{type:'boolean'}, 'photo-limit':{type:'string',default:'0'}, 'week-start':{type:'string'}, input:{type:'string'}, aside:{type:'boolean'},
  'fallback-export':{type:'string'}, 'source-export':{type:'string'}, output:{type:'string'}, usda:{type:'string'}, help:{type:'boolean'}
}});
if (values.help || Boolean(values.input) === Boolean(values.aside)) {
  console.log('npm run meal:week -- (--input CSV_DIRECTORY | --aside) [--week-start YYYY-MM-DD] [--source-export PRIVATE_REPORT.json] [--usda SR_LEGACY.zip] [--output NEW_PRIVATE_DIRECTORY]');
  process.exit(values.help ? 0 : 1);
}
const week = values['week-start'] ?? nextMonday();
const monday = new Date(week+'T00:00:00Z');
if (monday.getUTCDay() !== 1 || monday.toISOString().slice(0,10) !== week) throw new Error('Expected Monday YYYY-MM-DD');
const repo = dirname(realpathSync(execFileSync('git',['rev-parse','--git-common-dir'],{encoding:'utf8'}).trim()));
const base = join(repo,'.omo','mohemeokji',week);
const publicRoot = realpathSync('public');
const source = resolve('public/mohemeokji');
const skill = resolve('docs/skills/mohemeokji-weekly');
const file = 'supermarket_food_offers_'+week+'.csv';
const target = 'menu-'+week+'.html';
const sha = value => createHash('sha256').update(value).digest('hex');
const read = path => readFileSync(path,'utf8');
const save = (path, data) => writeFileSync(path,JSON.stringify(data,null,2)+'\n',{flag:'wx'});

function createOutput() {
  const parent = values.output ? dirname(resolve(values.output)) : base;
  if (!values.output) {
    execFileSync('git',['-C',repo,'check-ignore','-q',relative(repo,join(base,'run','report.json'))]);
    mkdirSync(base,{recursive:true,mode:0o700});
  }
  const real = realpathSync(parent);
  for (const root of [publicRoot,join(repo,'public')]) {
    if (real===root || real.startsWith(root+sep)) throw new Error('Output must be outside public/');
  }
  if (!values.output) return mkdtempSync(join(base,'run-'));
  const output = resolve(values.output);
  mkdirSync(output,{mode:0o700});
  return output;
}

// Aside may write to its own session sandbox. Only accept this run's session ID.
async function collect(request, inputs) {
  if (values.archive) {
    const raw = realpathSync(values.archive);
    if (!raw.startsWith(realpathSync(base)+sep) || !raw.endsWith(sep+'aside-original')) throw new Error('Invalid weekly archive');
    return normalizeSession(raw,inputs);
  }
  if (values.session) return recoverSession(values.session,inputs);
  const proc = spawn('aside',['exec','--host','local',request],{cwd:inputs,timeout:3600000,stdio:['ignore','pipe','pipe']});
  let prefix = '';
  for (const stream of [proc.stdout,proc.stderr]) {
    stream.setEncoding('utf8');
    stream.on('data', chunk => {
      if (prefix.length < 4096) prefix += chunk.slice(0,4096-prefix.length);
    });
  }
  const code = await new Promise((resolve,reject) => {
    proc.once('error',reject);
    proc.once('close',resolve);
  });
  const session = prefix.replace(/\x1b\[[0-9;]*m/g,'').match(/^created new session: ([a-zA-Z0-9_-]+)\s*$/m)?.[1];
  if (session) console.log('Aside session:',session);
  if (code !== 0) throw new Error('Aside execution failed: '+code);
  if ([file,'coverage.csv'].every(name=>existsSync(join(inputs,name)))) {
    const raw = join(dirname(inputs),'aside-original');
    renameSync(inputs,raw);
    mkdirSync(inputs);
    return normalizeSession(raw,inputs);
  }
  if (!session) throw new Error('No matching Aside session ID. Retry with --input.');
  recoverSession(session,inputs);
}

function recoverSession(session,inputs) {
  if (!/^[a-zA-Z0-9_-]+$/.test(session)) throw new Error('Invalid session');
  const users = join(homedir(),'.aside/u');
  const matches = [];
  for (const user of readdirSync(users).filter(id=>/^\d+$/.test(id))) {
    const sessions = join(users,user,'sessions');
    if (!existsSync(sessions)) continue;
    for (const entry of readdirSync(sessions,{withFileTypes:true})) {
      if (entry.isDirectory() && entry.name.endsWith('_'+session)) {
        matches.push(join(sessions,entry.name,'artifacts'));
      }
    }
  }
  if (matches.length !== 1) throw new Error('Expected exactly one Aside session directory.');
  const artifacts = matches[0];
  if (!lstatSync(artifacts).isDirectory()) throw new Error('Invalid Aside artifacts directory');
  const raw = join(dirname(inputs),'aside-original');
  cpSync(artifacts,raw,{recursive:true,force:false,errorOnExist:true,
    filter:path=>!lstatSync(path).isSymbolicLink()});
  normalizeSession(raw,inputs);
}

function normalizeSession(raw,inputs) {
  for (const name of [file,'coverage.csv']) {
    if (!lstatSync(join(raw,name)).isFile()) throw new Error('Invalid raw CSV');
  }
  execFileSync(process.env.MEAL_PYTHON || 'python3',[join(skill,'scripts/quarantine.py'),raw,inputs,file,join(repo,'.omo/mohemeokji/flyer-cache')],{stdio:'inherit'});
}

const output = createOutput();
console.log('Private run:',output);
const inputs = join(output,'input');
mkdirSync(inputs);
if (values.aside) {
  const prompt = read(join(skill,'references/aside-prompt.md')).split('\n---\n').at(-1);
  const end = new Date(+monday + 6*86400000).toISOString().slice(0,10);
  const request = prompt + '\n이번 단일 실행의 대상 주간을 '+week+'~'+end+'로 고정합니다. '+
    '현재 작업 폴더에 '+file+'와 coverage.csv를 저장하고 원문 증거도 함께 보존하세요. 예약 변경이나 게시는 하지 마세요.';
  await collect(request,inputs);
} else {
  for (const name of [file,'coverage.csv']) {
    writeFileSync(join(inputs,name),readFileSync(join(values.input,name)),{flag:'wx'});
  }
}
if (!existsSync(join(inputs,file)) || !existsSync(join(inputs,'coverage.csv'))) {
  throw new Error('Missing Aside files. Retry with --input pointing to the session artifacts directory.');
}
for (const name of [file,'coverage.csv']) {
  if (!lstatSync(join(inputs,name)).isFile()) throw new Error('Expected regular input file: '+name);
}
const csv = read(join(inputs,file));
const coverage = read(join(inputs,'coverage.csv'));
const {offers} = prepareDortmundInputs(csv,coverage,week);
let exported = values['source-export'] ? read(values['source-export']) : null;
let ontology = await collectOntology(offers,{sourceExport:exported ? JSON.parse(exported) : undefined});
if (ontology.report.status === 'source-unavailable' && values['fallback-export']) {
  const live = ontology.report;
  exported = read(values['fallback-export']);
  ontology = await collectOntology(offers,{sourceExport:JSON.parse(exported)});
  ontology.report.live = {status:live.status, candidates:null, code:live.code};
}
if (exported) ontology.report.exportSha256 = sha(exported);
save(join(output,'ontology.json'),ontology.report);
let {html,report} = compileDortmundWeek(csv,coverage,week,ontology.recipes);
const twin = compileDortmundWeek(csv,coverage,week,ontology.recipes);
if (twin.html !== html || JSON.stringify(twin.report) !== JSON.stringify(report)) {
  throw new Error('Weekly compilation produced inconsistent output');
}
const pageAudit=join(output,'flyer-pages.json');
if (existsSync(pageAudit)) {
  const data=read(pageAudit);
  report.flyerAudit={...JSON.parse(data).summary,sha256:sha(data)};
}
report.collector = values.backup ? 'deepseek-backup' : values.aside ? 'aside' : 'input';
report.ontology = {mode:ontology.report.mode,live:ontology.report.live,status:ontology.report.status, candidates:ontology.report.candidates,
  verified:ontology.report.verified.length,review:ontology.report.review.length,
  evidenceSha256:sha(read(join(output,'ontology.json')))};
console.log('02Ontology:',report.ontology.status,report.sourceMenus,'source menus');
const preview = join(output,'public','mohemeokji');
mkdirSync(preview,{recursive:true});

cpSync(join(source,'photos'),join(preview,'photos'),{recursive:true});
const limit = Number(values['photo-limit']);
if (!Number.isInteger(limit) || limit<0 || limit>10) throw new Error('Invalid photo limit');
const recent = readdirSync(source).filter(name=>/^menu-\d{4}-\d{2}-\d{2}\.html$/.test(name) && name<=target).sort().at(-1);
const photos = preparePhotos(html,{cache:join(base,'..','photo-cache'),output,preview,skill,limit,batch:values['batch-photos'],
  previous:recent ? read(join(source,recent)) : ''});
html = photos.html;
report.photos = photos.summary;
writeFileSync(join(preview,target),html);
console.log('Photos:',report.photos.attached,'attached,',report.photos.pending,'queued');
for (const asset of ['meal-studio.css','meal-studio.js']) cpSync(join(source,asset),join(preview,asset));
const index = read(join(source,'index.html'))
  .replaceAll(/menu-\d{4}-\d{2}-\d{2}\.html/g,target)
  .replace(/도르트문트 [^<]+ 식단 · 아침·점심·저녁 한식과 양식 →/,'도르트문트 '+week+' 주간 식단 · 아침·점심·저녁 한식과 양식 →');
if (!index.includes("location.replace('/mohemeokji/"+target+"')")) throw new Error('Weekly entry not found');
writeFileSync(join(preview,'index.html'),index);
report.hashes = {csv:sha(csv),coverage:sha(coverage),page:sha(html),entry:sha(index)};
const sourceReady = !values.backup && report.sourceMenus>0 && report.ontology.mode==='live';
report.status = !report.complete ? 'incomplete' : sourceReady ? 'verification-required' : 'source-review-required';
save(join(output,'preflight.json'),report);
for (const [store,info] of Object.entries(report.stores)) console.log(store,info.menus+' menus',21-info.gaps.length+'/21');
console.log('Flyer guides:',report.flyerGuides.linked,'linked,',report.flyerGuides.unlinked.length,'unlinked');
console.log('Review rows:',report.review.length,'Preview:',join(preview,target));

const partialStores = report.complete ? [] : Object.keys(report.stores).filter(store=>!report.stores[store].gaps.length);
if ((report.complete || partialStores.length) && values.usda) {
  execFileSync(process.execPath,[join(skill,'scripts/verify-dortmund-week.mjs'),week,resolve(values.usda),join(output,'qa'),preview,...partialStores],
    {stdio:'inherit'});
  const evidence = JSON.parse(read(join(output,'qa/report.json')));
  if (evidence.pageHash!==report.hashes.page) throw new Error('Candidate changed during QA');
  if (report.complete && sourceReady && !evidence.partial) report.status = 'review-required';
  report.verification = evidence;
}
if (report.status==='review-required' && (report.photos.review || report.photos.failed)) report.status='photo-review-required';
if (report.status==='review-required' && report.collection.some(r=>r.status!=='수집완료')) report.status='collection-review-required';
if (values.backup) report.status = 'backup-review-required';
report.approvalDigest = sha(JSON.stringify(report));
save(join(output,'report.json'),report);
console.log('Result:',report.status,join(output,'report.json'));
if (report.status !== 'review-required') process.exitCode = 2;
