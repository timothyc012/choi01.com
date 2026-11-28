import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';

const kinds = [
  ['paragraph', '', '텍스트'],
  ['h1', '# ', '제목 1'],
  ['h2', '## ', '제목 2'],
  ['h3', '### ', '제목 3'],
  ['bullet', '- ', '글머리 목록'],
  ['numbered', '1. ', '번호 목록'],
  ['todo', '- [ ] ', '체크리스트'],
  ['quote', '> ', '인용'],
  ['code', '', '코드 블록'],
] as const;
type Kind = typeof kinds[number][0];
type Block = { id: number; kind: Kind; text: string; prefix: string; suffix?: string; checked?: boolean };

function parse(source: string, nextId: () => number): Block[] {
  const lines = source.split('\n');
  const blocks: Block[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith('\`\`\`')) {
      const fence = line.match(/^\`{3,}/)?.[0] ?? '';
      const end = lines.findIndex((value, index) => index > i && value.trim() === fence);
      if (end > i) {
        blocks.push({ id: nextId(), kind: 'code', text: lines.slice(i + 1, end).join('\n'), prefix: line, suffix: lines[end] });
        i = end;
        continue;
      }
    }
    const token = line.match(/^(#{1,3} |[-*+] \[[ xX]\] |[-*+] |\d+[.)] |> )/)?.[0] ?? '';
    const kind = token.startsWith('#') ? (('h' + token.trim().length) as Kind)
      : /\[[ xX]\]/.test(token) ? 'todo' : /^\d/.test(token) ? 'numbered'
      : token.startsWith('>') ? 'quote' : token ? 'bullet' : 'paragraph';
    blocks.push({ id: nextId(), kind, prefix: token, text: line.slice(token.length), checked: /\[[xX]\]/.test(token) });
  }
  return blocks;
}

const serialize = (blocks: Block[]) => blocks.map(block =>
  block.kind === 'code' ? [block.prefix, block.text, block.suffix].join('\n') : block.prefix + block.text,
).join('\n');

function resized(el: HTMLTextAreaElement) {
  if (!el.clientWidth) return;
  el.style.height = 'auto';
  el.style.height = el.scrollHeight + 'px';
}

export function PageBlockEditor({ value, onChange, disabled }: { value: string; onChange(value: string): void; disabled: boolean }) {
  const id = useRef(0);
  const nextId = () => ++id.current;
  const [blocks, setBlocks] = useState(() => parse(value, nextId));
  const source = useRef(value);
  const inputs = useRef(new Map<number, HTMLTextAreaElement>());
  const focus = useRef<{ id: number; position: number } | null>(null);
  const [menu, setMenu] = useState<{ id: number; index: number } | null>(null);
  const [raw, setRaw] = useState(false);

  useLayoutEffect(() => {
    if (source.current !== value) {
      source.current = value;
      setBlocks(parse(value, () => ++id.current));
      setMenu(null);
    }
  }, [value]);
  useLayoutEffect(() => {
    for (const el of inputs.current.values()) resized(el);
    const pending = focus.current;
    const el = pending && inputs.current.get(pending.id);
    if (el && pending) {
      focus.current = null;
      el.focus();
      el.setSelectionRange(pending.position, pending.position);
    }
  });
  useLayoutEffect(() => {
    const observer = new ResizeObserver(() => {
      for (const el of inputs.current.values()) resized(el);
    });
    const first = inputs.current.values().next().value;
    if (first?.parentElement?.parentElement) observer.observe(first.parentElement.parentElement);
    return () => observer.disconnect();
  }, [raw, blocks.length]);

  function commit(items: Block[]) {
    const next = serialize(items);
    setBlocks(items);
    source.current = next;
    onChange(next);
  }

  function changeKind(block: Block, kind: Kind, text = block.text) {
    const prefix = kinds.find(item => item[0] === kind)?.[1] ?? '';
    const fence = String.fromCharCode(96).repeat(3);
    const result = { ...block, kind, text, prefix: kind === 'code' ? fence : prefix, suffix: kind === 'code' ? fence : undefined, checked: false };
    focus.current = { id: block.id, position: text.length };
    setMenu(null);
    commit(blocks.map(item => item.id === block.id ? result : item));
  }

  function key(event: KeyboardEvent<HTMLTextAreaElement>, block: Block, index: number) {
    if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
    if (menu?.id === block.id) {
      if (event.key === 'Escape') { event.preventDefault(); setMenu(null); return; }
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        setMenu({ id: block.id, index: (menu.index + (event.key === 'ArrowDown' ? 1 : kinds.length - 1)) % kinds.length });
        return;
      }
      if (event.key === 'Enter') {
        event.preventDefault();
        changeKind(block, kinds[menu.index][0], block.text === '/' ? '' : block.text);
        return;
      }
    }
    const { selectionStart, selectionEnd } = event.currentTarget;
    if (event.key === ' ' && block.kind === 'paragraph' && selectionStart === block.text.length && selectionStart === selectionEnd) {
      const shortcut = kinds.find(([type, prefix]) => type !== 'paragraph' && prefix === block.text + ' ');
      if (shortcut) {
        event.preventDefault();
        changeKind(block, shortcut[0], '');
        return;
      }
    }
    if (event.key === 'Enter' && !event.shiftKey && block.kind !== 'code') {
      event.preventDefault();
      if (!block.text && ['bullet', 'numbered', 'todo', 'quote'].includes(block.kind)) {
        changeKind(block, 'paragraph');
        return;
      }
      const kind = ['bullet', 'numbered', 'todo', 'quote'].includes(block.kind) ? block.kind : 'paragraph';
      const prefix = kind === 'numbered' ? (Number.parseInt(block.prefix, 10) + 1) + '. ' : kinds.find(item => item[0] === kind)?.[1] ?? '';
      const next = { id: nextId(), kind, prefix, text: block.text.slice(selectionEnd), checked: false };
      focus.current = { id: next.id, position: 0 };
      commit([...blocks.slice(0, index), { ...block, text: block.text.slice(0, selectionStart) }, next, ...blocks.slice(index + 1)]);
    } else if (event.key === 'Backspace' && selectionStart === 0 && selectionEnd === 0 && block.kind !== 'code') {
      if (block.kind !== 'paragraph') { event.preventDefault(); changeKind(block, 'paragraph'); }
      else if (index > 0) {
        event.preventDefault();
        const previous = blocks[index - 1];
        focus.current = { id: previous.id, position: previous.text.length };
        commit([...blocks.slice(0, index - 1), { ...previous, text: previous.text + block.text }, ...blocks.slice(index + 1)]);
      }
    }
  }

  return <section className="page-block-editor">
    <div className="page-block-tools">
      <span>본문</span>
      <button type="button" aria-pressed={raw} onClick={() => { setRaw(!raw); setMenu(null); }}>Markdown 원문</button>
    </div>
    {raw ? <textarea className="page-block-source" aria-label="문서 본문 Markdown 원문" value={value} disabled={disabled} onChange={event => {
      source.current = event.target.value;
      setBlocks(parse(event.target.value, nextId));
      onChange(event.target.value);
    }} /> : <div className="page-block-list">
      {blocks.map((block, index) => <div className={'page-block page-block-' + block.kind} key={block.id}>
        <div className="page-block-marker">
          {block.kind === 'todo' ? <input type="checkbox" aria-label={block.text || '할 일 완료'} checked={block.checked ?? false} disabled={disabled} onChange={event => {
            const checked = event.target.checked;
            commit(blocks.map(item => item.id === block.id ? { ...item, checked, prefix: item.prefix.replace(/\[[ xX]\]/, checked ? '[x]' : '[ ]') } : item));
          }} /> : block.kind === 'bullet' ? <span aria-hidden="true">•</span> : block.kind === 'numbered' ? <span aria-hidden="true">{block.prefix.trim()}</span> : null}
          <button type="button" className="page-block-add" aria-label={index + 1 + '번 블록 형식'} aria-expanded={menu?.id === block.id} disabled={disabled} onClick={() => {
            setMenu(menu?.id === block.id ? null : { id: block.id, index: 0 });
            inputs.current.get(block.id)?.focus();
          }}>＋</button>
        </div>
        <textarea rows={1} aria-label={index === 0 ? '문서 본문' : '문서 블록 ' + (index + 1)} value={block.text} disabled={disabled}
          placeholder={index === 0 ? '내용을 쓰거나 /를 입력하세요' : undefined}
          ref={el => { if (el) inputs.current.set(block.id, el); else inputs.current.delete(block.id); }}
          onKeyDown={event => key(event, block, index)}
          onBlur={event => { if (!event.currentTarget.parentElement?.contains(event.relatedTarget as Node | null)) setMenu(state => state?.id === block.id ? null : state); }}
          onChange={event => {
            const text = event.target.value;
            if (block.kind !== 'code' && text.includes('\n')) {
              const fragments = text.split('\n');
              const beforeCaret = text.slice(0, event.target.selectionStart).split('\n');
              const replacements = [{ ...block, text: fragments[0] }, ...parse(fragments.slice(1).join('\n'), nextId)];
              const focusedBlock = replacements[beforeCaret.length - 1] ?? replacements[replacements.length - 1];
              focus.current = { id: focusedBlock.id, position: Math.min(focusedBlock.text.length, beforeCaret.at(-1)?.length ?? 0) };
              setMenu(null);
              commit([...blocks.slice(0, index), ...replacements, ...blocks.slice(index + 1)]);
              return;
            }
            if (text === '/') setMenu({ id: block.id, index: 0 });
            else if (menu?.id === block.id) setMenu(null);
            commit(blocks.map(item => item.id === block.id ? { ...item, text } : item));
          }} />
        {menu?.id === block.id && <div role="group" className="page-block-menu" aria-label="블록 형식">
          {kinds.map(([kind, , label], option) => <button type="button" key={kind} className={option === menu.index ? 'is-current' : ''}
            onPointerDown={event => event.preventDefault()}
            onClick={() => changeKind(block, kind, block.text === '/' ? '' : block.text)}>{label}</button>)}
        </div>}
      </div>)}
    </div>}
  </section>;
}
