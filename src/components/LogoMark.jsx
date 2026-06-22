import React from 'react';

export function LogoMark({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect width="40" height="40" rx="10" fill="#D97757" />
      <path d="M12.5 13L19.5 27.5L26.5 13" stroke="white" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AIAvatar({ size = 28 }) {
  const inner = Math.round(size * 0.5);
  return (
    <div style={{
      width: size,
      height: size,
      borderRadius: 6,
      background: 'var(--color-brand-500)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}>
      <svg width={inner} height={inner} viewBox="0 0 24 24" fill="none">
        <path d="M5 7L12 19L19 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
