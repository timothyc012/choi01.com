import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const learningSource = readFileSync(resolve(root, 'public/zebra/learning.js'), 'utf8');
function learning() {
  const window = {};
  vm.runInNewContext(learningSource, { window, Math });
  return window.ZEBRA_LEARNING;
}

test('greedy graphemes keep German spelling units intact and ignore punctuation', () => {
  const api = learning();
  assert.deepEqual(Array.from(api.graphemes('Schule, Bücher!'), String), ['sch', 'u', 'l', 'e', 'b', 'ü', 'ch', 'e', 'r']);
  assert.deepEqual(Array.from(api.graphemes('ng ck tz sp st pf qu au ei eu äu ie aa ee oo ph th'), String), ['ng', 'ck', 'tz', 'sp', 'st', 'pf', 'qu', 'au', 'ei', 'eu', 'äu', 'ie', 'aa', 'ee', 'oo', 'ph', 'th']);
  assert.deepEqual(Array.from(api.required({ w: 'Mama' }), String), ['m', 'a']);
  assert.equal(api.isEligible({ t: 'Mama malt.' }, null), true);
  assert.equal(api.isEligible({ t: 'Mama malt.' }, []), false);
  assert.equal(api.isEligible({ t: 'Mama malt.' }, ['m', 'a', 'l', 't']), true);
  assert.equal(api.isEligible({ t: 'Mama malt.' }, ['m', 'a']), false);
});

test('progress migration accepts only safe legacy stars and words, not sentence indexes', () => {
  const api = learning();
  assert.deepEqual(JSON.parse(JSON.stringify(api.freshProgress())), { stars: 0, readWords: [], learned: null, sentences: {} });
  const migrated = api.loadProgress(null, JSON.stringify({ stars: 7, readWords: ['Oma', 4, 'Oma'], readSentences: [1, 2] }));
  assert.equal(migrated.stars, 7);
  assert.deepEqual(Array.from(migrated.readWords), ['Oma']);
  assert.deepEqual(JSON.parse(JSON.stringify(migrated.sentences)), {});
  assert.deepEqual(JSON.parse(JSON.stringify(api.loadProgress('{broken', 'null'))), { stars: 0, readWords: [], learned: null, sentences: {} });
  const current = api.loadProgress(JSON.stringify({ stars: -1, readWords: ['Haus'], learned: ['sch', 2], sentences: { 'Der Hund.': { attempts: 2, correct: 1, review: true } } }), null);
  assert.equal(current.stars, 0);
  assert.deepEqual(Array.from(current.learned), ['sch']);
  assert.equal(current.sentences['Der Hund.'].review, true);
});

test('sentence answers award once and distinguish independent, assisted, and retried answers', () => {
  const api = learning();
  const progress = api.freshProgress();
  const wrong = api.recordSentenceAnswer(progress, 'Die Katze schläft.', false);
  assert.equal(wrong.record.review, true);
  assert.equal(wrong.awarded, false);
  const assisted = api.recordSentenceAnswer(progress, 'Die Katze schläft.', true, { assisted: true, firstTry: false });
  assert.equal(assisted.awarded, true);
  assert.equal(assisted.record.review, true);
  assert.equal(progress.stars, 1);
  const laterIndependent = api.recordSentenceAnswer(progress, 'Die Katze schläft.', true, { firstTry: true });
  assert.equal(laterIndependent.awarded, false);
  assert.equal(laterIndependent.record.review, false);
  assert.equal(laterIndependent.record.independent, true);
  const fresh = api.freshProgress();
  const independent = api.recordSentenceAnswer(fresh, 'Oma malt.', true);
  assert.equal(independent.awarded, true);
  assert.equal(independent.record.review, false);
  assert.equal(independent.record.independent, true);
});

test('sentence queue honors level, learned graphemes and review priority', () => {
  const api = learning();
  const sentences = [{ t: 'Oma malt.', level: 1 }, { t: 'Mama malt.', level: 1 }, { t: 'Opa malt.', level: 2 }];
  const progress = api.freshProgress();
  progress.learned = ['o', 'm', 'a', 'l', 't', 'p'];
  progress.sentences['Mama malt.'] = { review: true };
  assert.deepEqual(Array.from(api.sentenceQueue(sentences, progress, { level: 1 }), (item) => item.t), ['Mama malt.', 'Oma malt.']);
  assert.deepEqual(Array.from(api.sentenceQueue(sentences, progress, { level: 1, reviewOnly: true }), (item) => item.t), ['Mama malt.']);
  progress.learned = ['m', 'a'];
  assert.deepEqual(Array.from(api.sentenceQueue(sentences, progress, { level: 1 }), (item) => item.t), []);
});

test('picture choices shuffle scene data without exposing a correct-answer marker in labels', () => {
  const api = learning();
  const sentence = { scene: { type: 'pair', actor: '🐈', object: '🛏️', label: 'Eine Katze schläft.' }, foils: [{ type: 'pair', actor: '🐕', object: '🛏️', label: 'Ein Hund schläft.' }, { type: 'pair', actor: '🐈', object: '⚽', label: 'Eine Katze spielt.' }] };
  const choices = api.makePictureChoices(sentence, () => 0);
  assert.equal(choices.length, 3);
  assert.equal(choices.filter((choice) => choice.correct).length, 1);
  assert.equal(choices.find((choice) => choice.correct).scene, sentence.scene);
  assert.deepEqual(Array.from(choices, (choice) => choice.scene), [sentence.foils[0], sentence.foils[1], sentence.scene]);
});

test('loaded sentence dictionary treats prototype-shaped sentence text as data', () => {
  const api = learning();
  const payload = JSON.parse('{"sentences":{"__proto__":{"review":true},"constructor":{"attempts":1,"review":true}}}');
  const progress = api.loadProgress(JSON.stringify(payload), null);
  assert.equal(Object.getPrototypeOf(progress.sentences), null);
  assert.equal(progress.sentences.constructor.review, true);
  assert.equal(Object.hasOwn(progress.sentences, '__proto__'), true);
});

test('audio keys are safe and vowel parts preserve diphthongs and contextual y', () => {
  const api = learning();
  assert.equal(api.audioKey('../Ärger!'), 'w_aerger');
  assert.equal(api.audioKey('Mein Name ist Mia.', 'sent_'), 'sent_mein_name_ist_mia');
  assert.deepEqual(JSON.parse(JSON.stringify(api.vowelParts('Haus'))), [{ text: 'H', vowel: false }, { text: 'au', vowel: true }, { text: 's', vowel: false }]);
  assert.deepEqual(JSON.parse(JSON.stringify(api.vowelParts('Yoga'))).map(({ text, vowel }) => [text, vowel]), [['Y', false], ['o', true], ['g', false], ['a', true]]);
  assert.deepEqual(JSON.parse(JSON.stringify(api.vowelParts('Yoga', { vowelY: true }))).map(({ text, vowel }) => [text, vowel]), [['Y', true], ['o', true], ['g', false], ['a', true]]);
  assert.deepEqual(JSON.parse(JSON.stringify(api.vowelParts('Oase'))), [{ text: 'O', vowel: true }, { text: 'a', vowel: true }, { text: 's', vowel: false }, { text: 'e', vowel: true }]);
});
