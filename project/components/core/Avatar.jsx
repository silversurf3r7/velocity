import React from 'react';

/**
 * Avatar — user or AI identity mark.
 * Pass `isAI` to render the Velocity AI glyph.
 * Pass `src` for photo avatars; otherwise shows initials.
 */
export function Avatar({
  src,
  name,
  size = 'md',
  shape = 'circle',
  isAI = false,
  style: extraStyle,
}) {
  const px = { xs: 20, sm: 28, md: 36, lg: 44, xl: 56 }[size] || 36;

  const initials = (n) => {
    if (!n) return '?';
    const parts = n.trim().split(/\s+/);
    return parts.length >= 2
      ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
      : n.slice(0, 2).toUpperCase();
  };

  const fontSize =
    px <= 20 ? '9px' :
    px <= 28 ? '11px' :
    px <= 36 ? '13px' :
    px <= 44 ? '15px' : '18px';

  const borderRadius =
    isAI ? 'var(--radius-avatar-ai)' :
    shape === 'rounded' ? 'var(--radius-md)' :
    'var(--radius-avatar)';

  const base = {
    width: px,
    height: px,
    borderRadius,
    overflow: 'hidden',
    flexShrink: 0,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: isAI ? 'var(--color-brand-500)' : 'var(--color-brand-100)',
    color: isAI ? 'white' : 'var(--color-brand-700)',
    fontSize,
    fontFamily: 'var(--font-body)',
    fontWeight: 'var(--weight-semibold)',
    letterSpacing: '0.01em',
    userSelect: 'none',
    ...extraStyle,
  };

  if (src) {
    return (
      <div style={base}>
        <img
          src={src}
          alt={name || 'avatar'}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
    );
  }

  if (isAI) {
    const s = Math.round(px * 0.46);
    return (
      <div style={base}>
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 7L12 19L19 7"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  return <div style={base}>{initials(name)}</div>;
}
