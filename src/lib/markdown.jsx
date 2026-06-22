import React from 'react';

function parseInline(text) {
  const segs = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return segs.map((s, i) => {
    if (/^\*\*(.+)\*\*$/.test(s)) return <strong key={i}>{s.slice(2, -2)}</strong>;
    if (/^\*(.+)\*$/.test(s)) return <em key={i}>{s.slice(1, -1)}</em>;
    if (/^`(.+)`$/.test(s)) return (
      <code key={i} style={{
        background: 'rgba(0,0,0,0.07)',
        padding: '1px 5px',
        borderRadius: 3,
        fontFamily: 'var(--font-mono)',
        fontSize: '0.88em',
      }}>
        {s.slice(1, -1)}
      </code>
    );
    return s;
  });
}

export function Markdown({ text }) {
  const blocks = (text || '').split(/\n\n+/);
  return (
    <div style={{ lineHeight: 'var(--leading-relaxed)', fontSize: 'var(--text-base)' }}>
      {blocks.map((b, i) => {
        if (b.startsWith('```')) {
          const lines = b.split('\n');
          const code = lines.slice(1, lines[lines.length - 1] === '```' ? -1 : undefined).join('\n');
          return (
            <pre key={i} style={{
              background: 'var(--color-code-bg)',
              color: 'var(--color-code-text)',
              padding: '14px 18px',
              borderRadius: 'var(--radius-code)',
              fontSize: 'var(--text-sm)',
              fontFamily: 'var(--font-mono)',
              overflowX: 'auto',
              margin: '10px 0',
              lineHeight: 1.6,
            }}>
              <code>{code}</code>
            </pre>
          );
        }

        if (b.startsWith('## ')) {
          return (
            <h3 key={i} style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--weight-semibold)', margin: '14px 0 6px' }}>
              {parseInline(b.slice(3))}
            </h3>
          );
        }

        if (/^[-•]\s/.test(b)) {
          const items = b.split('\n').filter(l => /^[-•]\s/.test(l)).map(l => l.replace(/^[-•]\s/, ''));
          return (
            <ul key={i} style={{ margin: '6px 0 10px', paddingLeft: 22, display: 'flex', flexDirection: 'column', gap: 3 }}>
              {items.map((it, j) => <li key={j}>{parseInline(it)}</li>)}
            </ul>
          );
        }

        if (/^\d+\./.test(b)) {
          const items = b.split('\n').filter(l => /^\d+\./.test(l)).map(l => l.replace(/^\d+\.\s*/, ''));
          return (
            <ol key={i} style={{ margin: '6px 0 10px', paddingLeft: 22, display: 'flex', flexDirection: 'column', gap: 3 }}>
              {items.map((it, j) => <li key={j}>{parseInline(it)}</li>)}
            </ol>
          );
        }

        const lines = b.split('\n');
        return (
          <p key={i} style={{ margin: '0 0 10px' }}>
            {lines.map((l, j) => [j > 0 && <br key={`br${j}`} />, parseInline(l)])}
          </p>
        );
      })}
    </div>
  );
}
