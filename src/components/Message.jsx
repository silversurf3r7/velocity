import React from 'react';
import { AIAvatar } from './LogoMark';
import { Markdown } from '../lib/markdown';

const ACTION_ICONS = [
  <>
    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z" />
    <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
  </>,
  <>
    <path d="M10 15V9a3 3 0 0 1 3-3l4 9v11H5.72a2 2 0 0 1-2-1.7l-1.38-9a2 2 0 0 1 2-2.3H10z" />
    <path d="M17 22h3a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-3" />
  </>,
  <>
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </>,
];

export function Message({ msg, streaming }) {
  if (msg.role === 'user') {
    return (
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 22 }}>
        <div style={{
          background: 'var(--color-bg-sidebar)',
          borderRadius: 'var(--radius-message-user)',
          padding: '12px 18px',
          maxWidth: '72%',
          fontSize: 'var(--text-base)',
          lineHeight: 'var(--leading-relaxed)',
          color: 'var(--color-text-primary)',
          wordBreak: 'break-word',
        }}>
          {msg.content}
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', gap: 14, marginBottom: 26 }}>
      <AIAvatar size={28} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 'var(--text-sm)',
          fontWeight: 'var(--weight-semibold)',
          color: 'var(--color-text-primary)',
          marginBottom: 8,
        }}>
          Velocity
        </div>
        {streaming
          ? (
            <div style={{ lineHeight: 'var(--leading-relaxed)', fontSize: 'var(--text-base)' }}>
              {msg.content}
              <span style={{
                display: 'inline-block',
                width: 2,
                height: '1em',
                background: 'var(--color-text-primary)',
                animation: 'vcb-blink 1s step-end infinite',
                verticalAlign: 'text-bottom',
                marginLeft: 1,
              }} />
            </div>
          )
          : <Markdown text={msg.content} />
        }
        {!streaming && msg.content && (
          <div style={{ display: 'flex', gap: 2, marginTop: 10, opacity: 0.45 }}>
            {ACTION_ICONS.map((icon, k) => (
              <button
                key={k}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 6,
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-text-secondary)',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-bg-sidebar)'; e.currentTarget.style.opacity = '1'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.opacity = ''; }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {icon}
                </svg>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
