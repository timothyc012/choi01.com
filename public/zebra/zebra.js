/* Zebra Lesen — local progress, explicit grapheme filtering and accessible practice. */
(function () {
  "use strict";
  const D = window.ZEBRA_DATA;
  const L = window.ZEBRA_LEARNING;
  if (!D || !L) return;

  const V2_KEY = "zebra:progress:v2";
  const V1_KEY = "zebra:progress:v1";
  const status = document.getElementById("speech-status");
  let rawV2 = null;
  let rawV1 = null;
  let storageAvailable = true;
  try { rawV2 = localStorage.getItem(V2_KEY); rawV1 = localStorage.getItem(V1_KEY); }
  catch (_) { storageAvailable = false; }
  const progress = L.loadProgress(rawV2, rawV1);
  if (!storageAvailable) status.textContent = "Der Browserspeicher ist gesperrt. Fortschritt bleibt nur bis zum Schließen dieser Seite erhalten.";
  function save() {
    if (!storageAvailable) return;
    try { localStorage.setItem(V2_KEY, JSON.stringify(progress)); }
    catch (_) { storageAvailable = false; status.textContent = "Der Browserspeicher ist gesperrt. Fortschritt bleibt nur bis zum Schließen dieser Seite erhalten."; }
  }
  const starsChip = document.getElementById("stars-chip");
  function renderStars() { starsChip.textContent = `⭐ ${progress.stars}`; }
  renderStars();

  // One Audio instance; interruption rejects the active sequence so it cannot resume later.
  const audio = new Audio();
  audio.preload = "none";
  let activePlayback = null;
  function cancelAudio() {
    const run = activePlayback;
    if (!run) return;
    activePlayback = null;
    run.cancelled = true;
    audio.pause();
    try { audio.currentTime = 0; } catch (_) { /* no metadata loaded */ }
    if (run.cancel) run.cancel(new Error("Audio playback was interrupted."));
  }
  function playSequence(items) {
    cancelAudio();
    const run = { cancelled: false, cancel: null };
    activePlayback = run;
    const sequence = (async () => {
      for (const item of items) {
        if (run.cancelled || activePlayback !== run) throw new Error("Audio playback was interrupted.");
        await playOne(run, item.prefix, item.text);
      }
    })();
    return sequence.catch((error) => {
      if (!run.cancelled && activePlayback === run) status.textContent = `Audio nicht verfügbar oder konnte nicht abgespielt werden: ${items.map((item) => item.text).join(", ")}.`;
      throw error;
    }).finally(() => { if (activePlayback === run) activePlayback = null; });
  }
  function playOne(run, prefix, text) {
    return new Promise((resolve, reject) => {
      let settled = false;
      const cleanup = () => {
        audio.removeEventListener("ended", onEnded);
        audio.removeEventListener("error", onError);
        if (run.cancel === cancel) run.cancel = null;
      };
      const finish = (error) => {
        if (settled) return;
        settled = true;
        cleanup();
        if (error) reject(error); else resolve();
      };
      const onEnded = () => finish();
      const onError = () => finish(new Error("Audio-Datei fehlt oder ist nicht lesbar."));
      const cancel = (error) => finish(error || new Error("Audio playback was interrupted."));
      run.cancel = cancel;
      audio.pause();
      try { audio.currentTime = 0; } catch (_) { /* no metadata loaded */ }
      audio.src = `./audio/${L.audioKey(text, prefix)}.mp3`;
      status.textContent = `🔊 ${text}`;
      audio.addEventListener("ended", onEnded, { once: true });
      audio.addEventListener("error", onError, { once: true });
      try {
        const result = audio.play();
        if (result && result.catch) result.catch((error) => finish(error));
      } catch (error) { finish(error); }
    });
  }
  function play(prefix, text) { return playSequence([{ prefix, text }]).catch(() => {}); }
  function addButton(parent, text, cls, handler) {
    const button = document.createElement("button"); button.type = "button"; button.className = cls || "btn"; button.textContent = text;
    button.addEventListener("click", handler); parent.appendChild(button); return button;
  }
  function element(tag, cls, text) { const el = document.createElement(tag); if (cls) el.className = cls; if (text !== undefined) el.textContent = text; return el; }
  function appendVowelText(parent, text, vowelY) {
    for (const part of L.vowelParts(text, { vowelY: !!vowelY })) {
      const node = document.createElement(part.vowel ? "mark" : "span");
      if (part.vowel) node.className = "vowel";
      node.textContent = part.text; parent.appendChild(node);
    }
  }
  function shuffle(items) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  const random = (items) => items[Math.floor(Math.random() * items.length)];

  // The checked boxes are a draft. Reading, games, and sentences use only the saved contract.
  const picker = document.getElementById("grapheme-picker");
  const summary = document.getElementById("filter-summary");
  const globalSummary = document.getElementById("filter-summary-global");
  const ids = [...new Set(D.letters.map((letter) => letter.id).filter(Boolean))];
  let draftLearned = Array.isArray(progress.learned) ? progress.learned.slice() : null;
  const checkboxById = new Map();
  ids.forEach((id) => {
    const data = D.letters.find((letter) => letter.id === id);
    const label = element("label", "grapheme-option");
    const input = document.createElement("input"); input.type = "checkbox"; input.value = id; input.checked = !!draftLearned && draftLearned.includes(id);
    checkboxById.set(id, input); label.append(input, document.createTextNode(data ? data.letter : id)); picker.appendChild(label);
  });
  const nullRadio = document.querySelector('input[name="learned-mode"][value="null"]');
  function syncDraftControls() {
    nullRadio.checked = draftLearned === null;
    checkboxById.forEach((box, id) => { box.checked = draftLearned !== null && draftLearned.includes(id); });
  }
  function updateFilterSummary() {
    const message = progress.learned === null
      ? "Aktive Auswahl: Noch nicht festgelegt — alle Grapheme, Wörter und Sätze werden gezeigt."
      : `Aktive Auswahl: ${progress.learned.length} Grapheme. Wörter und Sätze mit anderen Graphemen werden ausgeblendet.`;
    summary.textContent = message;
    globalSummary.textContent = message;
  }
  function applyLearned(value) {
    cancelAudio();
    progress.learned = value === null ? null : value.slice();
    draftLearned = progress.learned === null ? null : progress.learned.slice();
    syncDraftControls();
    save();
    updateFilterSummary();
    gameArea.replaceChildren(); gameArea.classList.remove("active");
    renderAll();
  }
  nullRadio.addEventListener("change", () => { if (nullRadio.checked) { draftLearned = null; syncDraftControls(); } });
  picker.addEventListener("change", () => { draftLearned = ids.filter((id) => checkboxById.get(id).checked); nullRadio.checked = false; });
  document.getElementById("starter-preset").addEventListener("click", () => {
    draftLearned = ["i", "m", "a", "l", "o", "t"].filter((id) => checkboxById.has(id)); syncDraftControls();
  });
  document.getElementById("filter-reset").addEventListener("click", () => applyLearned(null));
  document.getElementById("save-learned").addEventListener("click", () => applyLearned(draftLearned));
  function isEligible(item) { return L.isEligible(item, progress.learned); }
  syncDraftControls(); updateFilterSummary();

  document.querySelectorAll(".tab").forEach((tab) => tab.addEventListener("click", () => {
    cancelAudio();
    document.querySelectorAll(".tab").forEach((other) => { other.classList.toggle("active", other === tab); other.setAttribute("aria-selected", String(other === tab)); });
    document.querySelectorAll(".view").forEach((view) => view.classList.toggle("active", view.id === `view-${tab.dataset.view}`));
  }));

  const levelPicker = document.getElementById("level-picker");
  const wordGrid = document.getElementById("word-grid");
  let currentLevel = 1;
  function setupLevels(container, get, set, rerender) {
    [1, 2, 3].forEach((level) => {
      const button = addButton(container, `Stufe ${level}`, "level-btn", () => { cancelAudio(); set(level); setupLevelsActive(container, level); rerender(); });
      button.dataset.level = level;
    });
    setupLevelsActive(container, get());
  }
  function setupLevelsActive(container, level) { container.querySelectorAll(".level-btn").forEach((button) => button.classList.toggle("active", Number(button.dataset.level) === level)); }
  function empty(container, message) { container.appendChild(element("p", "empty-state", message)); }
  function renderWords() {
    wordGrid.replaceChildren();
    const words = D.words.filter((word) => word.level === currentLevel && isEligible({ w: word.w }));
    if (!words.length) { empty(wordGrid, "Für diese Stufe gibt es mit der gespeicherten Auswahl gerade keine passenden Wörter. Wähle weitere Grapheme oder zeige alles an."); return; }
    words.forEach((word) => {
      const card = element("article", "word-card");
      if (progress.readWords.includes(word.w)) card.appendChild(element("span", "btn done-award", "⭐"));
      card.appendChild(element("div", "emoji", word.e || "📖"));
      const syllables = element("div", "syl-row");
      word.s.forEach((syllable, index) => {
        const button = addButton(syllables, "", `syl ${index % 2 ? "tone-b" : "tone-a"}`, () => play("s_", syllable));
        appendVowelText(button, syllable, word.vowelY); button.setAttribute("aria-label", `Silbe ${syllable} hören`);
      });
      card.appendChild(syllables);
      const actions = element("div", "word-actions");
      addButton(actions, "🔊 Wort hören", "btn primary", () => play("w_", word.w));
      addButton(actions, "🦓 Silben hören", "btn", async (event) => {
        const button = event.currentTarget; button.disabled = true;
        try { await playSequence([...word.s.map((text) => ({ prefix: "s_", text })), { prefix: "w_", text: word.w }]); }
        catch (_) { /* the live region reports the failure or interruption */ }
        button.disabled = false;
      });
      addButton(actions, progress.readWords.includes(word.w) ? "✔️ Gelesen" : "✔️ Gelesen markieren", "btn", () => {
        if (!progress.readWords.includes(word.w)) { progress.readWords.push(word.w); progress.stars += 1; save(); renderStars(); renderWords(); }
      });
      card.appendChild(actions); wordGrid.appendChild(card);
    });
  }
  setupLevels(levelPicker, () => currentLevel, (level) => { currentLevel = level; }, renderWords);

  // Letter name is its own action. Sound cues and alternate contexts remain in whole example words.
  const letterGrid = document.getElementById("letter-grid");
  D.letters.forEach((letter) => {
    const tile = element("article", "letter-tile");
    const lowerGlyph = String(letter.id || letter.letter).toLowerCase();
    const upperGlyph = lowerGlyph === "ß" ? "ẞ" : lowerGlyph[0].toUpperCase() + lowerGlyph.slice(1);
    const glyph = `${upperGlyph} · ${lowerGlyph}`;
    tile.append(element("div", "glyph", glyph), element("div", "em", letter.e || "🔤"), element("div", "ex", letter.word));
    const details = element("div", "letter-details");
    details.appendChild(element("div", "phoneme", `Laut: ${letter.phoneme || "siehe Beispielwort"}`));
    details.appendChild(element("div", "letter-hint", letter.hint || "Höre den Laut im Beispielwort."));
    const controls = element("div", "letter-controls");
    if (letter.name) addButton(controls, `Name ${letter.letter} hören`, "btn", () => play("letter_", letter.id));
    addButton(controls, `Laut in „${letter.word}“ hören`, "btn primary", () => play("w_", letter.word));
    (letter.alternatives || []).forEach((alternative) => {
      const example = element("div", "letter-alternative");
      example.append(element("span", "em", alternative.e || "🔤"), element("strong", "", alternative.word), element("span", "phoneme", alternative.phoneme ? `Laut: ${alternative.phoneme}` : ""), element("span", "letter-hint", alternative.hint || ""));
      addButton(example, `Laut in „${alternative.word}“ hören`, "btn", () => play("w_", alternative.word));
      details.appendChild(example);
    });
    tile.append(details, controls); letterGrid.appendChild(tile);
  });

  const sentenceLevelPicker = document.getElementById("sentence-level-picker");
  const sentenceFlow = document.getElementById("sentence-flow");
  const sentenceEmpty = document.getElementById("sentence-empty");
  const sentenceCounters = document.getElementById("sentence-counters");
  const reviewToggle = document.getElementById("review-toggle");
  const sentenceRestart = document.getElementById("sentence-restart");
  let currentSentenceLevel = 1;
  let reviewOnly = false;
  let queue = [];
  let queueIndex = 0;
  let round = null;
  setupLevels(sentenceLevelPicker, () => currentSentenceLevel, (level) => { currentSentenceLevel = level; }, startSentenceQueue);
  reviewToggle.addEventListener("click", () => {
    cancelAudio(); reviewOnly = !reviewOnly; reviewToggle.textContent = `Wiederholen: ${reviewOnly ? "Ein" : "Aus"}`;
    reviewToggle.setAttribute("aria-pressed", String(reviewOnly)); startSentenceQueue();
  });
  sentenceRestart.addEventListener("click", () => { cancelAudio(); startSentenceQueue(); });
  function sentenceStats() {
    const eligible = D.sentences.filter((sentence) => sentence.level === currentSentenceLevel && isEligible(sentence));
    const records = eligible.map((sentence) => progress.sentences[sentence.t] || {});
    return {
      eligible: eligible.length,
      review: records.filter((record) => record.review).length,
      independent: records.filter((record) => record.independent).length,
    };
  }
  function refreshSentenceCounters() {
    const stats = sentenceStats();
    const remaining = Math.max(queue.length - queueIndex - (round && round.answered ? 1 : 0), 0);
    sentenceCounters.textContent = `Übrig: ${remaining} · Wiederholen: ${stats.review} · Selbstständig richtig: ${stats.independent}`;
  }
  function startSentenceQueue() {
    queue = L.sentenceQueue(D.sentences, progress, { level: currentSentenceLevel, reviewOnly });
    queueIndex = 0; round = null;
    refreshSentenceCounters(); renderSentence();
  }
  function renderSentence() {
    sentenceFlow.replaceChildren(); sentenceEmpty.hidden = true;
    refreshSentenceCounters();
    if (!queue.length || queueIndex >= queue.length) {
      sentenceFlow.hidden = true; sentenceEmpty.hidden = false;
      const stats = sentenceStats();
      if (!stats.eligible) sentenceEmpty.textContent = "Für diese Stufe gibt es mit der gespeicherten Grapheme-Auswahl keine passenden Sätze. Wähle weitere Grapheme oder zeige alles an.";
      else if (reviewOnly && !stats.review) sentenceEmpty.textContent = "Zurzeit ist kein passender Satz zur Wiederholung markiert.";
      else sentenceEmpty.textContent = "Diese Satzliste ist abgeschlossen.";
      return;
    }
    sentenceFlow.hidden = false;
    const sentence = queue[queueIndex];
    round = { sentence, attempts: 0, assisted: false, revealed: false, answered: false };
    sentenceFlow.appendChild(element("div", "sentence-prompt", sentence.t));
    sentenceFlow.appendChild(element("p", "parent-help", "Lies den Satz. Danach zeigst du die drei Bilder und wählst das passende aus."));
    addButton(sentenceFlow, "Bilder zeigen", "btn primary", (event) => {
      if (round.revealed) return;
      round.revealed = true; event.currentTarget.disabled = true; showSceneChoices(sentence);
    });
    addButton(sentenceFlow, "🔊 Satz als Hinweis hören", "btn", async () => {
      round.assisted = true;
      try { await playSequence([{ prefix: "sent_", text: sentence.t }]); } catch (_) {}
    });
  }
  function sceneSvg(scene) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg"); svg.setAttribute("viewBox", "0 0 180 110"); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", scene.label || "Bildszene");
    const add = (name, attrs) => { const node = document.createElementNS(ns, name); Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value)); svg.appendChild(node); return node; };
    const text = (value, x, y, size, attrs = {}) => { const node = add("text", { x, y, "text-anchor": "middle", "font-size": size, ...attrs }); node.textContent = value; return node; };
    if (scene.type === "color") {
      const colorMap = { red: "#d83a3a", blue: "#2874d0", yellow: "#f2c230", green: "#32964c", white: "#fff", pink: "#ed7fa7" };
      const fill = colorMap[scene.color];
      const stroke = { stroke: "#24332d", "stroke-width": 3, fill };
      switch (scene.object) {
        case "ball":
          add("circle", { cx: 90, cy: 56, r: 34, ...stroke });
          add("path", { d: "M60 56h60M90 22c18 18 18 50 0 68M90 22c-18 18-18 50 0 68", fill: "none", stroke: "#fff", "stroke-width": 2 }); break;
        case "car":
          add("path", { d: "M32 68h116l-9-24H62L46 56H32z", ...stroke });
          add("circle", { cx: 59, cy: 73, r: 11, fill: "#333", stroke: "#24332d", "stroke-width": 2 });
          add("circle", { cx: 124, cy: 73, r: 11, fill: "#333", stroke: "#24332d", "stroke-width": 2 });
          add("path", { d: "M66 47h28v18H53zM100 47h29l7 18h-36z", fill: "#d7efff", stroke: "#24332d", "stroke-width": 2 }); break;
        case "flower":
          for (let i = 0; i < 6; i++) { const angle = i * Math.PI / 3; add("ellipse", { cx: 90 + 20 * Math.cos(angle), cy: 39 + 20 * Math.sin(angle), rx: 12, ry: 17, transform: `rotate(${i * 60} ${90 + 20 * Math.cos(angle)} ${39 + 20 * Math.sin(angle)})`, ...stroke }); }
          add("circle", { cx: 90, cy: 39, r: 11, fill: "#f2c230", stroke: "#24332d", "stroke-width": 2 });
          add("path", { d: "M90 52v47M90 76q-20-15-27 0M90 83q20-15 27 0", fill: "none", stroke: "#32964c", "stroke-width": 5 }); break;
        case "house":
          add("path", { d: "M42 47 90 14l48 33v52H42z", ...stroke });
          add("rect", { x: 78, y: 68, width: 24, height: 31, fill: "#fff", stroke: "#24332d", "stroke-width": 2 }); break;
        case "shirt":
          add("path", { d: "M58 25 76 17h28l18 8 25 22-17 19-14-12v44H64V54L50 66 33 47z", ...stroke }); break;
        case "egg":
          add("path", { d: "M90 15C64 15 46 48 48 76c2 22 17 30 42 30s40-8 42-30c2-28-16-61-42-61z", ...stroke }); break;
        default: throw new Error(`Unbekanntes Farbobjekt: ${scene.object}`);
      }
      return svg;
    }
    if (scene.type === "count") {
      const positions = scene.count === 1 ? [[90, 62]] : scene.count === 2 ? [[57, 57], [123, 57]] : scene.count === 3 ? [[55, 45], [125, 45], [90, 87]] : [[55, 42], [125, 42], [55, 83], [125, 83]];
      positions.forEach(([x, y]) => text(scene.object, x, y, 35, { "font-family": "sans-serif" }));
      return svg;
    }
    if (scene.type === "position") {
      function drawBox(top) {
        const front = top + 18, center = top + 36, bottom = top + 70;
        add("polygon", { points: `52,${front} 90,${top} 128,${front} 90,${center}`, fill: "#e7b66f", stroke: "#70451f", "stroke-width": 3 });
        add("polygon", { points: `52,${front} 90,${center} 90,${bottom} 52,${top + 52}`, fill: "#b87532", stroke: "#70451f", "stroke-width": 3 });
        add("polygon", { points: `90,${center} 128,${front} 128,${top + 52} 90,${bottom}`, fill: "#cc8b45", stroke: "#70451f", "stroke-width": 3 });
        add("path", { d: `M90 ${top}v${bottom - top}M52 ${front}l38 ${center - front} 38-${center - front}`, fill: "none", stroke: "#70451f", "stroke-width": 2 });
      }
      if (scene.relation === "beside") {
        add("path", { d: "M32 82h116", stroke: "#9aa9a2", "stroke-width": 2 });
        text(scene.actor || "🧒", 52, 77, 38, { "font-family": "sans-serif" });
        text(scene.object, 130, 77, 40, { "font-family": "sans-serif" });
      } else if (scene.relation === "under") {
        drawBox(4);
        add("path", { d: "M47 22h86", stroke: "#70451f", "stroke-width": 2 });
        text(scene.actor || "🧒", 90, 108, 38, { "font-family": "sans-serif" });
      } else if (scene.relation === "on") {
        drawBox(36);
        text(scene.actor || "🧒", 90, 37, 38, { "font-family": "sans-serif" });
      } else if (scene.relation === "in") {
        drawBox(15);
        text(scene.actor || "🧒", 90, 69, 36, { "font-family": "sans-serif" });
        add("polygon", { points: "52,61 90,79 90,99 52,81", fill: "#b87532", stroke: "#70451f", "stroke-width": 3 });
        add("polygon", { points: "90,79 128,61 128,81 90,99", fill: "#cc8b45", stroke: "#70451f", "stroke-width": 3 });
        add("path", { d: "M52 61l38 18 38-18", fill: "none", stroke: "#70451f", "stroke-width": 3 });
      } else throw new Error(`Unbekannte Lagebeziehung: ${scene.relation}`);
      return svg;
    }
    if (scene.type === "pair") {
      text(scene.actor || "🧒", 53, 69, 43, { "font-family": "sans-serif" });
      text(scene.object, 127, 69, 43, { "font-family": "sans-serif" });
      return svg;
    }
    throw new Error(`Unbekannter Szenentyp: ${scene.type}`);
  }
  function showSceneChoices(sentence) {
    const choices = L.makePictureChoices(sentence);
    const group = element("div", "scene-choices"); group.setAttribute("role", "group"); group.setAttribute("aria-label", "Wähle das passende Bild");
    const feedback = element("p", "feedback"); feedback.setAttribute("role", "status"); feedback.setAttribute("aria-live", "polite");
    choices.forEach((choice, index) => {
      const button = document.createElement("button"); button.type = "button"; button.className = "scene-choice";
      button.setAttribute("aria-label", `Bild ${index + 1}: ${choice.scene.label || "Szene"}`); button.setAttribute("aria-pressed", "false");
      button.appendChild(sceneSvg(choice.scene));
      button.addEventListener("click", () => {
        if (round.answered) return;
        cancelAudio();
        round.attempts += 1;
        const correct = !!choice.correct;
        const result = L.recordSentenceAnswer(progress, sentence.t, correct, { assisted: round.assisted, firstTry: round.attempts === 1 });
        save(); renderStars();
        if (correct) {
          round.answered = true; button.classList.add("correct"); button.setAttribute("aria-pressed", "true");
          feedback.className = "feedback ok";
          feedback.textContent = round.assisted ? "Richtig. Der Satz bleibt zur Wiederholung markiert, weil du einen Audio-Hinweis genutzt hast." : round.attempts > 1 ? "Richtig! Lies den Satz später noch einmal ganz allein." : "Richtig! Das Bild passt zum Satz.";
          if (result.awarded) feedback.textContent += " ⭐ Ein Stern für diesen Satz!";
          group.querySelectorAll("button").forEach((item) => { item.disabled = true; });
          addButton(sentenceFlow, "Nächster Satz", "btn primary", () => { cancelAudio(); queueIndex += 1; renderSentence(); });
        } else {
          button.classList.add("wrong"); button.disabled = true; button.setAttribute("aria-pressed", "true");
          feedback.className = "feedback bad"; feedback.textContent = "Das passt noch nicht. Schau dir die Bilder noch einmal an und versuche es erneut.";
          button.setAttribute("aria-label", `Bild ${index + 1}, nicht passend: ${choice.scene.label || "Szene"}`);
        }
        refreshSentenceCounters();
      });
      group.appendChild(button);
    });
    sentenceFlow.append(group, feedback);
  }

  const gameArea = document.getElementById("game-area");
  let gameRound = null;
  function finishGameRound(feedback, buttons, type) {
    if (gameRound.solved) return;
    gameRound.solved = true;
    progress.stars += 1; save(); renderStars();
    feedback.className = "feedback ok"; feedback.textContent = "Richtig! ⭐ Ein Übungsstern.";
    buttons.forEach((button) => { button.disabled = true; });
    addButton(gameArea, "Nächste Aufgabe", "btn primary", () => startGame(type));
  }
  function phonemeKey(value) {
    return String(value || "").toLowerCase().replace(/[\s()[\]{}.,;:]/g, "");
  }
  function phonemeTokens(cue) {
    const text = String(cue || "").toLowerCase();
    const enclosed = [...text.matchAll(/\/([^/]+)\//g)].map((match) => match[1]);
    const candidates = enclosed.length ? enclosed : text.split(/\s+(?:oder|or)\s+|[,;]/i).map((part) => part.trim());
    return candidates.filter((token) => /^[\p{L}\p{M}ːˑʰʲʷ̯ˌˈ]+$/u.test(token)).map(phonemeKey);
  }
  function phonemeSet(letter) {
    return new Set([letter.phoneme, ...(letter.alternatives || []).map((item) => item.phoneme)].flatMap(phonemeTokens));
  }
  function onePhoneme(cue) {
    const tokens = new Set(phonemeTokens(cue));
    return tokens.size === 1 ? [...tokens][0] : null;
  }
  const contextDependentAnlaute = new Set(["a", "e", "i", "o", "u", "ä", "ö", "ü", "c", "g", "s", "v", "y", "ch"]);
  function contextualPhoneme(letter, word) {
    const example = (letter.alternatives || []).find((item) => item.word === word && item.phoneme);
    if (example) return onePhoneme(example.phoneme);
    if (letter.word === word) return onePhoneme(letter.phoneme);
    if (contextDependentAnlaute.has(letter.id) || (letter.alternatives || []).length) return null;
    return onePhoneme(letter.phoneme);
  }
  function soundsOverlap(first, second) {
    return first.startsWith(second) || second.startsWith(first);
  }
  function distinctSoundLetters(targetId, sound) {
    return D.letters.filter((letter) => {
      if (letter.id === targetId || (progress.learned !== null && !progress.learned.includes(letter.id))) return false;
      const sounds = phonemeSet(letter);
      return sounds.size > 0 && ![...sounds].some((candidate) => soundsOverlap(sound, candidate));
    });
  }
  function buildGame(type) {
    cancelAudio(); gameRound = null;
    gameArea.replaceChildren(); gameArea.classList.add("active");
    const eligible = D.words.filter((word) => isEligible({ w: word.w }));
    const feedback = element("p", "feedback"); feedback.setAttribute("role", "status"); feedback.setAttribute("aria-live", "polite");
    const optionsContainer = element("div", "choices");
    gameArea.append(optionsContainer, feedback);
    if (type === "anlaut") {
      const targets = eligible.filter((word) => {
        const targetId = String(word.anlaut || "").toLowerCase();
        if (!word.e || !targetId) return false;
        const grapheme = D.letters.find((letter) => letter.id === targetId);
        const sound = grapheme && contextualPhoneme(grapheme, word.w);
        return !!sound && distinctSoundLetters(targetId, sound).length > 0;
      });
      if (!targets.length) { gameArea.replaceChildren(); empty(gameArea, "Für Anlaut finden gibt es keine eindeutige Auswahl mit mindestens zwei verschiedenen Lauten. Wähle weitere Grapheme oder ein anderes Spiel."); return; }
      const target = random(targets);
      const targetId = String(target.anlaut).toLowerCase();
      const grapheme = D.letters.find((letter) => letter.id === targetId);
      const sound = contextualPhoneme(grapheme, target.w);
      const alternatives = distinctSoundLetters(targetId, sound);
      const choices = shuffle([grapheme, ...shuffle(alternatives).slice(0, 3)]);
      gameRound = { solved: false };
      gameArea.insertBefore(element("p", "prompt", `${target.e} Womit beginnt das Wort?`), optionsContainer);
      addButton(gameArea, "🔊 Wort hören", "btn", () => play("w_", target.w));
      const buttons = [];
      choices.forEach((letter) => {
        const button = addButton(optionsContainer, letter.letter, "choice", (event) => {
          if (gameRound.solved) return;
          cancelAudio();
          if (letter.id === targetId) finishGameRound(feedback, buttons, type);
          else { event.currentTarget.classList.add("wrong"); event.currentTarget.disabled = true; feedback.className = "feedback bad"; feedback.textContent = "Dieser Laut passt nicht. Versuch es noch einmal."; }
        });
        buttons.push(button);
      });
      return;
    }
    if (type === "silben") {
      const pool = eligible.filter((word) => word.s.length > 1 && word.e);
      if (!pool.length) { gameArea.replaceChildren(); empty(gameArea, "Für das Silben-Puzzle gibt es mit deiner Auswahl keine passenden Wörter."); return; }
      const target = random(pool);
      const pieces = shuffle(target.s);
      let nextIndex = 0;
      gameRound = { solved: false };
      gameArea.insertBefore(element("p", "prompt", `${target.e} Baue das Wort aus seinen Silben.`), optionsContainer);
      addButton(gameArea, "🔊 Wort hören", "btn", () => play("w_", target.w));
      addButton(gameArea, "Silben einzeln hören", "btn", () => playSequence(target.s.map((text) => ({ prefix: "s_", text }))).catch(() => {}));
      const assembly = element("div", "assembly"); gameArea.insertBefore(assembly, optionsContainer);
      const buttons = [];
      pieces.forEach((syllable, index) => {
        const button = addButton(optionsContainer, "", `choice ${index % 2 ? "tone-b" : "tone-a"}`, (event) => {
          if (gameRound.solved) return;
          cancelAudio();
          if (syllable !== target.s[nextIndex]) {
            event.currentTarget.classList.add("wrong"); feedback.className = "feedback bad"; feedback.textContent = "Diese Silbe gehört später. Probier weiter."; return;
          }
          event.currentTarget.disabled = true; event.currentTarget.classList.remove("wrong");
          const placed = element("span", `syl-chip ${nextIndex % 2 ? "tone-b" : "tone-a"}`); appendVowelText(placed, syllable, target.vowelY); assembly.appendChild(placed);
          nextIndex += 1;
          if (nextIndex === target.s.length) finishGameRound(feedback, buttons, type);
          else { feedback.className = "feedback"; feedback.textContent = "Gut, weiter mit der nächsten Silbe."; }
        });
        appendVowelText(button, syllable, target.vowelY); buttons.push(button);
      });
      return;
    }
    const groupsByRhyme = new Map();
    eligible.filter((word) => word.rhyme).forEach((word) => {
      if (!groupsByRhyme.has(word.rhyme)) groupsByRhyme.set(word.rhyme, []);
      groupsByRhyme.get(word.rhyme).push(word);
    });
    const reviewedGroups = [...groupsByRhyme.entries()].map(([rhyme, words]) => [rhyme, [...new Map(words.map((word) => [word.w, word])).values()]]).filter(([, words]) => words.length >= 2);
    const targetGroups = reviewedGroups.filter(([rhyme]) => reviewedGroups.some(([other]) => other !== rhyme));
    if (!targetGroups.length || !targetGroups.some(([rhyme]) => {
      const otherWords = reviewedGroups.filter(([other]) => other !== rhyme).flatMap(([, words]) => words);
      return new Set(otherWords.map((word) => word.w)).size >= 2;
    })) { gameArea.replaceChildren(); empty(gameArea, "Für den Reim-Finder fehlen zwei eindeutige, geprüfte Gegenwörter aus anderen Reimgruppen. Wähle weitere Grapheme oder ein anderes Spiel."); return; }
    const [targetRhyme, sameGroup] = random(targetGroups.filter(([rhyme]) => new Set(reviewedGroups.filter(([other]) => other !== rhyme).flatMap(([, words]) => words.map((word) => word.w))).size >= 2));
    const target = random(sameGroup);
    const match = random(sameGroup.filter((word) => word.w !== target.w));
    const foils = shuffle(reviewedGroups.filter(([rhyme]) => rhyme !== targetRhyme).flatMap(([, words]) => words).filter((word) => word.w !== target.w)).slice(0, 2);
    const choices = shuffle([match, ...foils]);
    gameRound = { solved: false };
    const prompt = element("p", "prompt"); prompt.append(document.createTextNode("Was reimt sich auf „")); appendVowelText(prompt, target.w, target.vowelY); prompt.append(document.createTextNode("“?"));
    gameArea.insertBefore(prompt, optionsContainer);
    addButton(gameArea, "🔊 Wort hören", "btn", () => play("w_", target.w));
    const buttons = [];
    choices.forEach((word) => {
      const button = addButton(optionsContainer, "", "choice", (event) => {
        if (gameRound.solved) return;
        cancelAudio();
        if (word.rhyme === targetRhyme) finishGameRound(feedback, buttons, type);
        else { event.currentTarget.classList.add("wrong"); event.currentTarget.disabled = true; feedback.className = "feedback bad"; feedback.textContent = "Das reimt sich nicht. Noch einmal."; }
      });
      appendVowelText(button, word.w, word.vowelY); buttons.push(button);
    });
  }
  function startGame(type) { buildGame(type); }
  document.querySelectorAll(".game-card").forEach((card) => card.addEventListener("click", () => startGame(card.dataset.game)));

  function renderAll() {
    updateFilterSummary(); renderWords(); startSentenceQueue();
  }
  renderAll();
})();
