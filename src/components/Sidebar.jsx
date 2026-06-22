import React, { useState } from 'react';
import { LogoMark } from './LogoMark';

function groupConvos(arr) {
  const g = { Today: [], Yesterday: [], 'Last 7 days': [], Older: [] };
  const now = Date.now();
  arr.forEach(c => {
    const d = (now - c.ts) / 86400000;
    if (d < 1) g.Today.push(c);
    else if (d < 2) g.Yesterday.push(c);
    else if (d < 7) g['Last 7 days'].push(c);
    else g.Older.push(c);
  });
  return g;
}

export function Sidebar({ convos, activeId, onSelect, onNew }) {
  const [hov, setHov] = useState(null);
  const groups = groupConvos(convos);

  return (
    <div style={{
      width: 'var(--sidebar-width)',
      background: 'var(--color-bg-sidebar)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      flexShrink: 0,
      borderRight: '1px solid var(--color-border)',
    }}>
      {/* Header */}
      <div style={{ padding: '16px 16px 8px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <LogoMark size={30} />
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-lg)',
          fontWeight: 'var(--weight-medium)',
          letterSpacing: '-0.02em',
          color: 'var(--color-text-primary)',
        }}>
          Velocity
        </span>
      </div>

      {/* New conversation button */}
      <div style={{ padding: '6px 12px 10px' }}>
        <button
          onClick={onNew}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 12px',
            background: 'transparent',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-button)',
            cursor: 'pointer',
            fontSize: 'var(--text-sm)',
            fontWeight: 'var(--weight-medium)',
            color: 'var(--color-text-primary)',
            transition: 'background 120ms',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.04)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
          New conversation
        </button>
      </div>

      {/* Conversation list */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 8px' }}>
        {Object.entries(groups).filter(([, v]) => v.length).map(([label, items]) => (
          <div key={label} style={{ marginBottom: 10 }}>
            <div style={{
              fontSize: 10,
              fontWeight: 'var(--weight-medium)',
              color: 'var(--color-text-tertiary)',
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              padding: '8px 8px 4px',
            }}>
              {label}
            </div>
            {items.map(c => {
              const active = c.id === activeId;
              return (
                <button
                  key={c.id}
                  onClick={() => onSelect(c.id)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '7px 10px',
                    borderRadius: 'var(--radius-md)',
                    border: 'none',
                    background: active ? 'var(--color-interactive-subtle)' : hov === c.id ? 'rgba(0,0,0,0.04)' : 'transparent',
                    cursor: 'pointer',
                    transition: 'background 100ms',
                  }}
                  onMouseEnter={() => setHov(c.id)}
                  onMouseLeave={() => setHov(null)}
                >
                  <div style={{
                    fontSize: 'var(--text-sm)',
                    fontWeight: active ? 'var(--weight-medium)' : 'var(--weight-regular)',
                    color: active ? 'var(--color-brand-600)' : 'var(--color-text-primary)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}>
                    {c.title}
                  </div>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* User profile footer */}
      <div style={{
        padding: '12px 14px',
        borderTop: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}>
        <div style={{
          width: 30,
          height: 30,
          borderRadius: '50%',
          background: 'var(--color-brand-100)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 11,
          fontWeight: 'var(--weight-semibold)',
          color: 'var(--color-brand-700)',
          flexShrink: 0,
        }}>
          SC
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: 'var(--text-sm)',
            fontWeight: 'var(--weight-medium)',
            color: 'var(--color-text-primary)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}>
            Sarah Chen
          </div>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)' }}>
            Free plan
          </div>
        </div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
          style={{ color: 'var(--color-text-tertiary)', flexShrink: 0, cursor: 'pointer' }}>
          <circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />
        </svg>
      </div>
    </div>
  );
}
