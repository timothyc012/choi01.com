/* Zebra Lesen — Logik. Reines Vanilla JS, keine Abhängigkeiten, kein Server.
 * Fortschritt liegt in localStorage (Gerät lokal). TTS über speechSynthesis de-DE.
 */
(function () {
  "use strict";

  const D = window.ZEBRA_DATA;

  // ---------- Progress ----------
  const LS_KEY = "zebra:progress:v1";
  const progress = loadProgress();

  function loadProgress() {
    try {
      const p = JSON.parse(localStorage.getItem(LS_KEY));
      if (p && typeof p.stars === "number") {
        return {
          stars: p.stars,
          readWords: Array.isArray(p.readWords) ? p.readWords : [],
          readSentences: Array.isArray(p.readSentences) ? p.readSentences : [],
        };
      }
    } catch {}
    return { stars: 0, readWords: [], readSentences: [] };
  }
  function saveProgress() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(progress)); } catch {}
  }
  const starsChip = document.getElementById("stars-chip");
  function renderStars() { starsChip.textContent = "⭐ " + progress.stars; }
  function awardStar() {
    progress.stars += 1;
    saveProgress();
    renderStars();
  }
  renderStars();

  // ---------- TTS ----------
  let germanVoice = null;
  const speechStatus = document.getElementById("speech-status");
  function pickVoice() {
    const voices = speechSynthesis.getVoices();
    if (!voices.length) return;
    const de = voices.filter((v) => /^de/i.test(v.lang));
    // kindgerechte, klare Stimme bevorzugen; sonst irgendeine de-Stimme.
    germanVoice =
      de.find((v) => /female|anna|katja|petra|marlene/i.test(v.name)) || de[0] || null;
  }
  if ("speechSynthesis" in window) {
    pickVoice();
    speechSynthesis.onvoiceschanged = pickVoice;
  }

  // Pre-recorded audio first (Safari-safe); speechSynthesis is the fallback.
  // Filenames mirror scripts/gen-zebra-audio.mjs — keep speakKey() in sync.
  function speakKey(s) {
    return s
      .toLowerCase()
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");
  }
  const audioCache = {};

  // speak(displayText, opts) — finds audio/<prefix>key.mp3, plays it; falls back to TTS.
  function speakSound(keyText, speakText, prefix, opts = {}) {
    const key = (prefix || "w_") + speakKey(keyText);
    let a = audioCache[key];
    if (!a) {
      a = new Audio(`./audio/${key}.mp3`);
      a.preload = "auto";
      audioCache[key] = a;
      a.dataset.failed = "0";
      a.addEventListener("error", () => { a.dataset.failed = "1"; });
    }
    if (a.dataset.failed === "1") return ttsSpeak(speakText, opts);
    return new Promise((resolve) => {
      a.onended = () => resolve();
      a.onerror = () => { a.dataset.failed = "1"; ttsSpeak(speakText, opts).then(resolve); };
      // clone so a slow first load doesn't block replays of the same key
      a.currentTime = 0;
      const p = a.play();
      if (p && p.catch) p.catch(() => ttsSpeak(speakText, opts).then(resolve));
    });
  }

  function ttsSpeak(text, opts = {}) {
    if (!("speechSynthesis" in window)) {
      speechStatus.textContent = "이 브라우저는 음성 읽기를 지원하지 않습니다.";
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      if (!germanVoice) pickVoice();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "de-DE";
      if (germanVoice) u.voice = germanVoice;
      u.rate = opts.rate ?? 0.85;
      u.pitch = opts.pitch ?? 1.05;
      u.onend = () => resolve();
      u.onerror = () => resolve();
      try {
        if (speechSynthesis.paused) speechSynthesis.resume();
        speechSynthesis.speak(u);
      } catch { resolve(); }
    });
  }

  function speak(text, opts = {}) {
    speechStatus.textContent = `🔊 ${text}`;
    return speakSound(text, text, "w_", opts);
  }

  function speakSyllable(syl, opts = {}) {
    speechStatus.textContent = `🔊 ${syl}`;
    return speakSound(syl, syl, "s_", opts);
  }

  function speakSentence(text, opts = {}) {
    speechStatus.textContent = `🔊 ${text}`;
    return speakSound(text, text, "sent_", opts);
  }

  function speakLetter(letterObj) {
    speechStatus.textContent = `🔊 ${letterObj.letter} — ${letterObj.word}`;
    return speakSound(letterObj.letter, letterObj.sound, "letter_");
  }

  // ---------- Tabs ----------
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
      tab.classList.add("active");
      tab.parentElement.querySelectorAll('[role="tab"]').forEach((t) => {
        t.setAttribute("aria-selected", String(t === tab));
      });
      document.getElementById("view-" + tab.dataset.view).classList.add("active");
    });
  });
  // ---------- Vowel marking (Zebra-Stil: 모음 하이라이트) ----------
  // Digraphs count as one vowel unit; each gets the .vowel class.
  const VOWEL_DIGRAPHS = ["au", "ei", "eu", "ie", "äu"];
  const VOWELS = /[aeiouyäöü]/i;
  function markVowels(text) {
    const low = text.toLowerCase();
    let out = "";
    for (let i = 0; i < text.length;) {
      const digraph = VOWEL_DIGRAPHS.find((d) => low.startsWith(d, i));
      if (digraph) {
        out += `<span class="vowel">${text.slice(i, i + digraph.length)}</span>`;
        i += digraph.length;
      } else if (VOWELS.test(text[i])) {
        out += `<span class="vowel">${text[i]}</span>`;
        i += 1;
      } else {
        out += text[i];
        i += 1;
      }
    }
    return out;
  }

  // ---------- Lesen view ----------
  const levelPicker = document.getElementById("level-picker");
  const wordGrid = document.getElementById("word-grid");
  let currentLevel = 1;
  const levels = [1, 2, 3];

  levels.forEach((lv) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "level-btn" + (lv === currentLevel ? " active" : "");
    b.textContent = "Stufe " + lv;
    b.addEventListener("click", () => {
      currentLevel = lv;
      levelPicker.querySelectorAll(".level-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      renderWords();
    });
    levelPicker.appendChild(b);
  });

  function sylTone(i) { return i % 2 === 0 ? "tone-a" : "tone-b"; }

  function renderWords() {
    wordGrid.innerHTML = "";
    D.words
      .filter((w) => w.level === currentLevel)
      .forEach((word) => {
        const card = document.createElement("div");
        card.className = "word-card";

        const done = progress.readWords.includes(word.w);
        if (done) {
          const badge = document.createElement("span");
          badge.className = "btn done-award";
          badge.textContent = "⭐";
          card.appendChild(badge);
        }

        const emoji = document.createElement("div");
        emoji.className = "emoji";
        emoji.textContent = word.e || "📖";
        card.appendChild(emoji);

        const sylRow = document.createElement("div");
        sylRow.className = "syl-row";
        word.s.forEach((s, i) => {
          const syl = document.createElement("button");
          syl.type = "button";
          syl.className = "syl " + sylTone(i);
          syl.innerHTML = markVowels(s);
          syl.addEventListener("click", () => {
            syl.classList.add("played");
            speakSyllable(s);
          });
          sylRow.appendChild(syl);
        });
        card.appendChild(sylRow);

        const actions = document.createElement("div");
        actions.className = "word-actions";

        const playBtn = document.createElement("button");
        playBtn.type = "button";
        playBtn.className = "btn primary";
        playBtn.textContent = "🔊 Wort";
        playBtn.addEventListener("click", () => speak(word.w));
        actions.appendChild(playBtn);

        const swingBtn = document.createElement("button");
        swingBtn.type = "button";
        swingBtn.className = "btn";
        swingBtn.textContent = "🦓 Silben";
        swingBtn.title = "Silbenschwingen: Silben nacheinander hören";
        swingBtn.addEventListener("click", async () => {
          swingBtn.disabled = true;
          for (const [i, s] of word.s.entries()) {
            const btn = sylRow.children[i];
            btn.classList.add("playing", "played");
            await speakSyllable(s);
            btn.classList.remove("playing");
            await new Promise((r) => setTimeout(r, 180));
          }
          await speak(word.w);
          swingBtn.disabled = false;
        });
        actions.appendChild(swingBtn);

        const doneBtn = document.createElement("button");
        doneBtn.type = "button";
        doneBtn.className = "btn" + (done ? " blue" : "");
        doneBtn.textContent = done ? "✔️" : "✔️ Gelesen";
        doneBtn.addEventListener("click", () => {
          if (!progress.readWords.includes(word.w)) {
            progress.readWords.push(word.w);
            awardStar();
          }
          renderWords();
        });
        actions.appendChild(doneBtn);

        card.appendChild(actions);
        wordGrid.appendChild(card);
      });
  }
  renderWords();

  // ---------- Buchstaben view ----------
  const letterGrid = document.getElementById("letter-grid");
  D.letters.forEach((l) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "letter-tile";
    tile.innerHTML =
      `<div class="glyph">${l.letter}</div>` +
      `<div class="em">${l.e}</div>` +
      `<div class="ex">${l.word}</div>`;
    tile.addEventListener("click", async () => {
      // Buchstabennamen + Beispielwort hören.
      await speakLetter(l);
      await speak(l.word);
    });
    letterGrid.appendChild(tile);
  });

  // ---------- Sätze view ----------
  const sentenceLevelPicker = document.getElementById("sentence-level-picker");
  const sentenceGrid = document.getElementById("sentence-grid");
  let currentSentenceLevel = 1;

  [1, 2, 3].forEach((lv) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "level-btn" + (lv === currentSentenceLevel ? " active" : "");
    b.textContent = "Stufe " + lv;
    b.addEventListener("click", () => {
      currentSentenceLevel = lv;
      sentenceLevelPicker.querySelectorAll(".level-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      renderSentences();
    });
    sentenceLevelPicker.appendChild(b);
  });

  function renderSentences() {
    sentenceGrid.innerHTML = "";
    D.sentences
      .map((s, i) => ({ sentence: s, index: i }))
      .filter(({ sentence }) => sentence.level === currentSentenceLevel)
      .forEach(({ sentence: s, index: i }) => {
        const done = progress.readSentences.includes(i);
        const card = document.createElement("div");
        card.className = "word-card sentence-card";
        if (s.e) {
          const em = document.createElement("div");
          em.className = "emoji";
          em.textContent = s.e;
          card.appendChild(em);
        }
        const sentence = document.createElement("span");
        sentence.className = "sent";
        sentence.textContent = `${done ? "⭐ " : ""}${s.t}`;
        card.appendChild(sentence);
        const row = document.createElement("div");
        row.className = "word-actions";
        const hear = document.createElement("button");
        hear.type = "button";
        hear.className = "btn primary";
        hear.textContent = "🔊 Hören";
        hear.addEventListener("click", () => speakSentence(s.t));
        row.appendChild(hear);
        const ok = document.createElement("button");
        ok.type = "button";
        ok.className = "btn";
        ok.textContent = done ? "✔️" : "✔️ Gelesen";
        ok.addEventListener("click", () => {
          if (!progress.readSentences.includes(i)) {
            progress.readSentences.push(i);
            awardStar();
          }
          renderSentences();
        });
        row.appendChild(ok);
        card.appendChild(row);
        sentenceGrid.appendChild(card);
      });
  }
  renderSentences();

  // ---------- Spiele ----------
  const gameArea = document.getElementById("game-area");
  const gameList = document.getElementById("game-list");
  const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  document.querySelectorAll(".game-card").forEach((card) => {
    card.addEventListener("click", () => {
      gameArea.classList.add("active");
      if (card.dataset.game === "anlaut") startAnlaut();
      if (card.dataset.game === "silben") startSilben();
      if (card.dataset.game === "reim") startReim();
    });
  });

  function feedback(el, ok, msg) {
    el.className = "feedback " + (ok ? "ok" : "bad");
    el.textContent = msg;
  }

  // Spiel 1: Anlaut finden
  function startAnlaut() {
    const withEmoji = D.words.filter((w) => w.e && w.anlaut);
    const word = rand(withEmoji);
    const letters = D.letters.map((l) => l.letter);
    const distractors = shuffle(letters.filter((x) => x !== word.anlaut)).slice(0, 3);
    const options = shuffle([word.anlaut, ...distractors]);

    gameArea.innerHTML = `
      <div class="prompt"><span style="font-size:2rem">${word.e}</span> Womit beginnt das Wort?</div>
      <div class="choices"></div>
      <div class="feedback"></div>`;
    const choices = gameArea.querySelector(".choices");
    const fb = gameArea.querySelector(".feedback");
    speak(word.w);

    options.forEach((L) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "choice";
      b.textContent = L;
      b.addEventListener("click", () => {
        if (L === word.anlaut) {
          b.classList.add("correct");
          feedback(fb, true, `Richtig! ${word.w} ⭐`);
          awardStar();
          speak(word.w);
          setTimeout(startAnlaut, 1600);
        } else {
          b.classList.add("wrong");
          feedback(fb, false, "Versuch es noch einmal!");
        }
      });
      choices.appendChild(b);
    });
  }

  // Spiel 2: Silben-Puzzle
  function startSilben() {
    const multi = D.words.filter((w) => w.s.length > 1 && w.e);
    const word = rand(multi);
    const pool = shuffle(word.s.map((s, i) => ({ s, i })));

    gameArea.innerHTML = `
      <div class="prompt"><span style="font-size:2rem">${word.e}</span> Baue das Wort! (tap the syllables)</div>
      <div class="assembly"></div>
      <div class="pool"></div>
      <div class="feedback"></div>`;
    const assembly = gameArea.querySelector(".assembly");
    const poolEl = gameArea.querySelector(".pool");
    const fb = gameArea.querySelector(".feedback");
    speak(word.w);

    let step = 0;
    pool.forEach(({ s, i }) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "syl-chip " + sylTone(i);
      chip.innerHTML = markVowels(s);
      chip.addEventListener("click", () => {
        chip.disabled = true;
        chip.style.opacity = "0.25";
        const placed = document.createElement("span");
        placed.className = "syl-chip " + sylTone(i);
        placed.innerHTML = markVowels(s);
        assembly.appendChild(placed);
        speak(s);

        if (i !== step) {
          feedback(fb, false, "Oh! Andere Silbe zuerst.");
          setTimeout(() => { startSilben(); }, 1200);
          return;
        }
        step += 1;
        if (step === word.s.length) {
          feedback(fb, true, `${word.w}! Super! ⭐`);
          awardStar();
          speak(word.w);
          setTimeout(startSilben, 2000);
        }
      });
      poolEl.appendChild(chip);
    });
  }

  // Spiel 3: Reim-Finder
  function startReim() {
    const rhymes = D.words.filter((w) => w.rhyme);
    const byRhyme = {};
    rhymes.forEach((w) => { (byRhyme[w.rhyme] ||= []).push(w); });
    const groups = Object.values(byRhyme).filter((g) => g.length >= 2);
    const group = rand(groups);
    const target = rand(group);
    const match = rand(group.filter((w) => w.w !== target.w));
    const others = shuffle(rhymes.filter((w) => w.rhyme !== target.rhyme)).slice(0, 2);
    const options = shuffle([match, ...others]);

    gameArea.innerHTML = `
      <div class="prompt">Was reimt sich auf „${markVowels(target.w)}“?</div>
      <div class="choices"></div>
      <div class="feedback"></div>`;
    const choices = gameArea.querySelector(".choices");
    const fb = gameArea.querySelector(".feedback");
    speak(target.w);

    options.forEach((w) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "choice";
      b.innerHTML = markVowels(w.w);
      b.addEventListener("click", () => {
        if (w.rhyme === target.rhyme) {
          b.classList.add("correct");
          feedback(fb, true, `${target.w} – ${w.w}! ⭐`);
          awardStar();
          speak(`${target.w} — ${w.w}`);
          setTimeout(startReim, 1800);
        } else {
          b.classList.add("wrong");
          feedback(fb, false, "Das reimt sich nicht. Noch einmal!");
        }
      });
      choices.appendChild(b);
    });
  }
})();
