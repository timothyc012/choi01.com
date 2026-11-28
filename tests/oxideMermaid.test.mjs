import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { hasUnsupportedMermaidContent } from '../src/diagram/rasterMermaid.ts';

describe('Oxide Mermaid source safety', () => {
  it('accepts ordinary labels, class inheritance and bidirectional arrows', () => {
    for (const source of [
      'flowchart LR\n A[Click OK] <--> B[Image icon]',
      'classDiagram\n Animal <|-- Duck\n Animal : +String name',
      'sequenceDiagram\n Alice->>Bob: Click image\n Bob-->>Alice: OK',
    ]) assert.equal(hasUnsupportedMermaidContent(source), false, source);
  });
  it('rejects active content and requests before rendering', () => {
    for (const source of [
      '%%{init: {"securityLevel":"loose"}}%%\ngraph TD\nA-->B',
      'graph TD\nA[<img src="/track">]',
      'graph TD\nclick A "/track"',
      'graph TD\nA@{ img: "/track" }',
      'graph TD\nA[![x](/track)]',
      'graph TD\nclassDef x fill:url(/track)',
      '---\nconfig:\n  securityLevel: loose\n---\ngraph TD\nA-->B',
    ]) assert.equal(hasUnsupportedMermaidContent(source), true, source);
  });
});
