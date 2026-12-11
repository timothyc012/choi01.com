import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const html = readFileSync(resolve(root, 'public/zebra/index.html'), 'utf8');
const wordsSource = readFileSync(resolve(root, 'public/zebra/words.js'), 'utf8');
const zebraSource = readFileSync(resolve(root, 'public/zebra/zebra.js'), 'utf8');

function createDom() {
  const dom = new JSDOM(html, { runScripts: 'outside-only', pretendToBeVisual: true, url: 'http://localhost/zebra/' });
  dom.window.speechSynthesis = {
    cancelCount: 0,
    spoken: [],
    cancel() { this.cancelCount += 1; },
    getVoices() { return []; },
    speak(utterance) {
      this.spoken.push(utterance.text);
      utterance.onstart?.();
      utterance.onend?.();
    },
  };
  dom.window.SpeechSynthesisUtterance = class {
    constructor(text) { this.text = text; }
  };
  dom.window.eval(wordsSource);
  dom.window.eval(zebraSource);
  return dom;
}

test('Zebra data has valid reading and rhyme metadata', () => {
  const dom = new JSDOM('', { runScripts: 'outside-only' });
  dom.window.eval(wordsSource);
  const data = dom.window.ZEBRA_DATA;
  const letters = new Set(data.letters.map(({ letter }) => letter));
  const words = data.words.map(({ w }) => w);
  const rhymeGroups = new Map();

  assert.equal(new Set(words).size, words.length);
  for (const word of data.words) {
    assert.ok(word.w);
    assert.ok(Array.isArray(word.s) && word.s.length > 0);
    assert.ok(word.s.every((syllable) => syllable.length > 0));
    assert.ok(letters.has(word.anlaut));
    if (word.rhyme) {
      const group = rhymeGroups.get(word.rhyme) ?? [];
      group.push(word.w);
      rhymeGroups.set(word.rhyme, group);
    }
  }
  for (const [rhyme, group] of rhymeGroups) {
    assert.ok(group.length >= 2, `${rhyme} has fewer than two words`);
  }
});

test('Anlaut game renders four choices and rewards the correct answer', () => {
  const dom = createDom();
  dom.window.Math.random = () => 0;
  dom.window.document.querySelector('[data-view="spiele"]').click();
  dom.window.document.querySelector('[data-game="anlaut"]').click();

  const choices = [...dom.window.document.querySelectorAll('#game-area .choice')];
  assert.equal(choices.length, 4);
  assert.ok(choices.some((choice) => choice.textContent === 'O'));
  choices.find((choice) => choice.textContent === 'O').click();
  assert.match(dom.window.document.querySelector('#game-area .feedback').textContent, /Richtig!/);
  assert.equal(dom.window.document.querySelector('#stars-chip').textContent, '⭐ 1');
  dom.window.close();
});

test('Sentence view filters by Stufe', () => {
  const dom = createDom();
  dom.window.document.querySelector('[data-view="saetze"]').click();
  const levelButtons = [...dom.window.document.querySelectorAll('#sentence-level-picker .level-btn')];
  assert.equal(levelButtons.length, 3);
  assert.equal(dom.window.document.querySelectorAll('#sentence-grid .sentence-card').length, 4);

  levelButtons[1].click();
  assert.equal(dom.window.document.querySelectorAll('#sentence-grid .sentence-card').length, 5);
  assert.equal(levelButtons[1].classList.contains('active'), true);
  assert.equal(levelButtons.filter((button) => button.classList.contains('active')).length, 1);
  assert.match(dom.window.document.querySelector('#sentence-grid').textContent, /Die Katze sitzt/);
  assert.doesNotMatch(dom.window.document.querySelector('#sentence-grid').textContent, /Die Oma liest/);
  dom.window.document.querySelector('#sentence-grid .btn:not(.primary)').click();
  const progress = JSON.parse(dom.window.localStorage.getItem('zebra:progress:v1'));
  assert.deepEqual(progress.readSentences, [4]);

  levelButtons[2].click();
  assert.equal(dom.window.document.querySelectorAll('#sentence-grid .sentence-card').length, 3);
  assert.equal(levelButtons[2].classList.contains('active'), true);
  levelButtons[0].click();
  assert.equal(dom.window.document.querySelectorAll('#sentence-grid .sentence-card').length, 4);
  assert.equal(levelButtons[0].classList.contains('active'), true);
  assert.equal(dom.window.document.querySelectorAll('#sentence-grid button[type="button"]').length, 8);
  dom.window.close();
});


test('Wort speech does not clear the WebKit speech queue before speaking', () => {
  const dom = createDom();
  dom.window.document.querySelector('[data-view="lesen"]').click();
  dom.window.document.querySelector('#word-grid .btn.primary').click();

  assert.equal(dom.window.speechSynthesis.cancelCount, 0);
  assert.deepEqual(dom.window.speechSynthesis.spoken, ['Oma']);
  assert.match(dom.window.document.querySelector('#speech-status').textContent, /재생 완료/);
  dom.window.close();
});
