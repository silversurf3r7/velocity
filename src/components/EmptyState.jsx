import React from 'react';
import { LogoMark } from './LogoMark';

const PROMPTS = [
  'Explain quantum entanglement simply',
  'Write a short poem about morning',
  'Help me debug a JavaScript function',
  'What makes a good design system?',
];

export function EmptyState({ onPrompt }) {
  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 24px',
      textAlign: 'center',
    }}>
      <LogoMark size={52} />
      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'var(--text-3xl)',
        fontWeight: 'var(--weight-semibold)',
        letterSpacing: '-0.02em',
        color: 'var(--color-text-primary)',
        margin: '20px 0 8px',
      }}>
        How can I help you?
      </h2>
      <p style={{
        fontSize: 'var(--text-base)',
        color: 'var(--color-text-secondary)',
        margin: '0 0 28px',
        maxWidth: 380,
        lineHeight: 'var(--leading-relaxed)',
      }}>
        Ask me anything — writing, analysis, coding, research, or thinking something through.
      </p>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 10,
        maxWidth: 500,
      }}>
        {PROMPTS.map((p, i) => (
          <button
            key={i}
            onClick={() => onPrompt(p)}
            style={{
              textAlign: 'left',
              padding: '12px 16px',
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-card)',
              cursor: 'pointer',
              fontSize: 'var(--text-sm)',
              color: 'var(--color-text-secondary)',
              lineHeight: 'var(--leading-normal)',
              transition: 'all 120ms',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--color-brand-300)';
              e.currentTarget.style.color = 'var(--color-text-primary)';
              e.currentTarget.style.background = 'var(--color-brand-50)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--color-border)';
              e.currentTarget.style.color = 'var(--color-text-secondary)';
              e.currentTarget.style.background = 'var(--color-surface)';
            }}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
