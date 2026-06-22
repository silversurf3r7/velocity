import React, { useState, useEffect, useRef } from 'react';
import { MODELS } from '../lib/constants';

export function ModelSelector({ model, onSelect }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: '6px 12px',
          background: 'transparent',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-button)',
          cursor: 'pointer',
          fontSize: 'var(--text-sm)',
          fontWeight: 'var(--weight-medium)',
          color: 'var(--color-text-primary)',
          transition: 'background 120ms',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg-sidebar)'}
        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
      >
        {model.name}
        <svg
          width="12" height="12" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
          style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 200ms' }}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div style={{
          position: 'absolute',
          top: 'calc(100% + 6px)',
          left: 0,
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-popover)',
          boxShadow: 'var(--shadow-lg)',
          padding: 6,
          minWidth: 240,
          zIndex: 100,
          animation: 'vcb-fade-in 120ms ease',
        }}>
          {MODELS.map(m => (
            <button
              key={m.id}
              onClick={() => { onSelect(m); setOpen(false); }}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '8px 12px',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                background: m.id === model.id ? 'var(--color-interactive-subtle)' : 'transparent',
                cursor: 'pointer',
                transition: 'background 100ms',
              }}
              onMouseEnter={e => e.currentTarget.style.background = m.id === model.id ? 'var(--color-interactive-subtle)' : 'var(--color-bg-sidebar)'}
              onMouseLeave={e => e.currentTarget.style.background = m.id === model.id ? 'var(--color-interactive-subtle)' : 'transparent'}
            >
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-medium)', color: 'var(--color-text-primary)' }}>
                {m.name}
              </div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)', marginTop: 2 }}>
                {m.desc}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
