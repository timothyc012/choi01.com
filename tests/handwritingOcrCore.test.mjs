import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ctcGreedyDecode,
  inkStrength,
  lineTensor,
  parseCharacterDict,
  REC_HEIGHT,
  REC_MIN_WIDTH,
  splitInkLines,
} from '../src/canvas/handwritingOcrCore.ts';

describe('handwriting OCR dictionary', () => {
  it('reads the PostProcess.character_dict list, quoted items included', () => {
    const yml = [
      'PostProcess:',
      '  name: CTCLabelDecode',
      '  character_dict:',
      '  - 가',
      "  - '#'",
      "  - ''''",
      '  - 나',
      'Other: 1',
    ].join('\r\n');
    assert.deepEqual(parseCharacterDict(yml), ['가', '#', "'", '나']);
  });
});

describe('CTC decoding', () => {
  it('collapses repeats, drops blanks and maps the last class to a space', () => {
    const dict = ['안', '녕'];
    const classes = dict.length + 2; // blank + dict + space
    const onehot = index => Array.from({ length: classes }, (_, c) => (c === index ? 0.9 : 0.1 / (classes - 1)));
    // 안 안 blank 녕 space 안
    const data = [1, 1, 0, 2, 3, 1].flatMap(onehot);
    const { text, confidence } = ctcGreedyDecode(data, 6, classes, dict);
    assert.equal(text, '안녕 안');
    assert.ok(confidence > 0.8 && confidence <= 0.9);
  });
});

function image(width, height, inkRows) {
  const rgba = new Uint8ClampedArray(width * height * 4).fill(255);
  for (const [y0, y1, x0, x1] of inkRows) {
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const i = (y * width + x) * 4;
      rgba[i] = 250; rgba[i + 1] = 200; rgba[i + 2] = 0; // light yellow ink
    }
  }
  return rgba;
}

describe('ink lines', () => {
  it('treats faint coloured ink as full-strength ink', () => {
    const ink = inkStrength(image(4, 1, [[0, 1, 1, 2]]), 4, 1);
    assert.equal(ink[1], 255);
    assert.equal(ink[0], 0);
  });

  it('keeps a small gap inside a line and splits at a real line gap', () => {
    const width = 200;
    const height = 140;
    // Line 1: a body plus a detached mark 3 px below; line 2 well below.
    const rgba = image(width, height, [[10, 40, 20, 150], [43, 46, 30, 40], [90, 120, 15, 90]]);
    const lines = splitInkLines(inkStrength(rgba, width, height), width, height);
    assert.equal(lines.length, 2);
    assert.deepEqual(lines[0], { x0: 20, y0: 10, x1: 150, y1: 46 });
    assert.deepEqual(lines[1], { x0: 15, y0: 90, x1: 90, y1: 120 });
  });

  it('builds a black-on-white height-48 tensor padded to the minimum width', () => {
    const width = 100;
    const height = 40;
    const ink = inkStrength(image(width, height, [[10, 30, 10, 60]]), width, height);
    const [line] = splitInkLines(ink, width, height);
    const tensor = lineTensor(ink, width, line);
    assert.equal(tensor.width, REC_MIN_WIDTH);
    assert.equal(tensor.data.length, 3 * REC_HEIGHT * REC_MIN_WIDTH);
    const at = (x, y) => tensor.data[y * tensor.width + x];
    assert.ok(at(20, REC_HEIGHT / 2) < -0.9, 'ink is near black (-1)');
    assert.ok(at(1, 1) > 0.9, 'margin is white (+1)');
    assert.equal(at(REC_MIN_WIDTH - 1, 10), 0, 'padding stays zero like zero1-dedoc');
  });
});
