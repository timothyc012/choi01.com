(function (root) {
  "use strict";

  const MULTIGRAPHEMES = ["sch", "ch", "ng", "ck", "tz", "qu", "pf", "sp", "st", "au", "ei", "eu", "äu", "ie", "aa", "ee", "oo", "ph", "th"];
  const VOWELS = new Set(["a", "e", "i", "o", "u", "ä", "ö", "ü", "á", "é", "í", "ó", "ú"]);
  const VOWEL_GROUPS = ["au", "ei", "eu", "äu", "ie", "aa", "ee", "oo"];

  function graphemes(text) {
    const source = String(text ?? "").toLowerCase();
    const result = [];
    for (let i = 0; i < source.length;) {
      const match = MULTIGRAPHEMES.find((part) => source.startsWith(part, i));
      if (match) {
        result.push(match);
        i += match.length;
      } else {
        const char = source[i++];
        if (/^[a-zäöüß]$/.test(char)) result.push(char);
      }
    }
    return result;
  }

  function required(item) {
    return [...new Set(graphemes(item?.w || item?.t || ""))];
  }

  function isEligible(item, learned) {
    return learned === null || (Array.isArray(learned) && required(item).every((id) => learned.includes(id)));
  }

  function freshProgress() {
    return { stars: 0, readWords: [], learned: null, sentences: Object.create(null) };
  }

  function parse(raw) {
    if (typeof raw !== "string") return null;
    try { return JSON.parse(raw); } catch { return null; }
  }

  function safeStars(value) {
    return Number.isSafeInteger(value) && value >= 0 ? value : 0;
  }

  function loadProgress(rawV2, rawV1) {
    const current = parse(rawV2);
    if (current && typeof current === "object" && !Array.isArray(current)) {
      const progress = freshProgress();
      progress.stars = safeStars(current.stars);
      progress.readWords = Array.isArray(current.readWords) ? [...new Set(current.readWords.filter((word) => typeof word === "string" && word.length > 0))] : [];
      progress.learned = current.learned === null ? null : Array.isArray(current.learned) ? [...new Set(current.learned.filter((id) => typeof id === "string" && /^[a-zäöüß]+$/.test(id)))] : null;
      if (current.sentences && typeof current.sentences === "object" && !Array.isArray(current.sentences)) {
        for (const [text, record] of Object.entries(current.sentences)) {
          if (typeof text !== "string" || !record || typeof record !== "object" || Array.isArray(record)) continue;
          const attempts = Number.isSafeInteger(record.attempts) && record.attempts >= 0 ? record.attempts : 0;
          progress.sentences[text] = {
            attempts,
            correct: Number.isSafeInteger(record.correct) && record.correct >= 0 ? Math.min(record.correct, attempts) : 0,
            review: record.review === true,
            independent: record.independent === true,
            awarded: record.awarded === true,
          };
        }
      }
      return progress;
    }
    const legacy = parse(rawV1);
    if (legacy && typeof legacy === "object" && !Array.isArray(legacy)) {
      const progress = freshProgress();
      progress.stars = safeStars(legacy.stars);
      progress.readWords = Array.isArray(legacy.readWords) ? [...new Set(legacy.readWords.filter((word) => typeof word === "string" && word.length > 0))] : [];
      return progress;
    }
    return freshProgress();
  }

  function recordSentenceAnswer(progress, text, correct, options = {}) {
    const record = Object.hasOwn(progress.sentences, text) ? progress.sentences[text] : (progress.sentences[text] = { attempts: 0, correct: 0, review: false, independent: false, awarded: false });
    const firstTry = options.firstTry !== false;
    record.attempts += 1;
    if (correct) record.correct += 1;
    const independent = correct && options.assisted !== true && firstTry;
    record.independent = independent;
    record.review = !independent;
    const awarded = correct && !record.awarded;
    if (awarded) {
      progress.stars = safeStars(progress.stars) + 1;
      record.awarded = true;
    }
    return { awarded, record };
  }

  function sentenceQueue(sentences, progress, { level = 1, reviewOnly = false } = {}) {
    const recordFor = (text) => Object.hasOwn(progress.sentences, text) ? progress.sentences[text] : undefined;
    return sentences.filter((sentence) => sentence.level === level && isEligible(sentence, progress.learned) && (!reviewOnly || recordFor(sentence.t)?.review === true))
      .map((sentence, index) => ({ sentence, index }))
      .sort((a, b) => Number(recordFor(b.sentence.t)?.review === true) - Number(recordFor(a.sentence.t)?.review === true) || a.index - b.index)
      .map(({ sentence }) => sentence);
  }

  function makePictureChoices(sentence, random = Math.random) {
    const choices = [{ scene: sentence.scene, correct: true }, ...(sentence.foils || []).map((scene) => ({ scene, correct: false }))];
    for (let i = choices.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [choices[i], choices[j]] = [choices[j], choices[i]];
    }
    return choices;
  }

  function audioKey(text, prefix = "w_") {
    const safe = String(text ?? "").toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
    return `${prefix}${safe}`;
  }

  function vowelParts(text, { vowelY = false } = {}) {
    const chars = Array.from(String(text ?? ""));
    const parts = [];
    for (let i = 0; i < chars.length;) {
      const lower = chars.slice(i).join("").toLowerCase();
      const group = VOWEL_GROUPS.find((part) => lower.startsWith(part));
      const value = group ? chars.slice(i, i + group.length).join("") : chars[i];
      const normalized = value.toLowerCase();
      const vowel = group !== undefined || VOWELS.has(normalized) || (normalized === "y" && vowelY);
      parts.push({ text: value, vowel });
      i += Array.from(value).length;
    }
    return parts;
  }

  root.ZEBRA_LEARNING = { graphemes, required, isEligible, freshProgress, loadProgress, recordSentenceAnswer, sentenceQueue, makePictureChoices, audioKey, vowelParts };
})(window);
