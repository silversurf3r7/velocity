import React, { useState, useEffect, useRef } from 'react';

export function Composer({ onSend, disabled }) {
  const [val, setVal] = useState('');
  const ref = useRef(null);
  const canSend = val.trim() && !disabled;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 200) + 'px';
  }, [val]);

  const send = () => {
    const t = val.trim();
    if (!t || disabled) return;
    onSend(t);
    setVal('');
  };

  return (
    <div style={{ padding: '10px 20px 18px', background: 'var(--color-bg)', flexShrink: 0 }}>
      <div style={{
        maxWidth: 'var(--content-max-width)',
        margin: '0 auto',
        background: 'var(--color-surface)',
        borderRadius: 'var(--radius-composer)',
        border: '1px solid var(--color-border)',
        boxShadow: 'var(--shadow-md)',
        padding: '14px 16px 10px',
      }}>
        <textarea
          ref={ref}
          value={val}
          onChange={e => setVal(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
          placeholder="Message Velocity…"
          disabled={disabled}
          rows={1}
          style={{
            width: '100%',
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-base)',
            color: 'var(--color-text-primary)',
            lineHeight: 'var(--leading-relaxed)',
            background: 'transparent',
            maxHeight: 200,
            overflowY: 'auto',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
          <div style={{ display: 'flex', gap: 4 }}>
            {[
              <path key="0" d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />,
              <><circle key="c" cx="12" cy="12" r="10" /><path key="p" d="M12 8v4l3 3" /></>,
            ].map((icon, k) => (
              <button
                key={k}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 'var(--radius-md)',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-text-tertiary)',
                  transition: 'background 100ms',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg-sidebar)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {icon}
                </svg>
              </button>
            ))}
          </div>
          <button
            onClick={send}
            disabled={!canSend}
            style={{
              width: 34,
              height: 34,
              borderRadius: 'var(--radius-button)',
              border: 'none',
              background: canSend ? 'var(--color-brand-500)' : 'var(--color-neutral-300)',
              cursor: canSend ? 'pointer' : 'not-allowed',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background 120ms',
              flexShrink: 0,
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: 7, fontSize: 11, color: 'var(--color-text-tertiary)' }}>
        Velocity can make mistakes. Consider checking important information.
      </div>
    </div>
  );
}
