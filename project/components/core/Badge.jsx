import React from 'react';

/**
 * Badge — compact status/label pill.
 * Variants map to semantic intent colors.
 */
export function Badge({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  style: extraStyle,
}) {
  const variants = {
    default:     { background: 'var(--color-neutral-200)',  color: 'var(--color-text-secondary)' },
    subtle:      { background: 'var(--color-neutral-100)',  color: 'var(--color-text-tertiary)', border: '1px solid var(--color-border)' },
    brand:       { background: 'var(--color-brand-100)',    color: 'var(--color-brand-700)' },
    'brand-fill':{ background: 'var(--color-brand-500)',    color: 'white' },
    success:     { background: 'var(--color-success-bg)',   color: 'var(--color-success)' },
    error:       { background: 'var(--color-error-bg)',     color: 'var(--color-error)' },
    warning:     { background: 'var(--color-warning-bg)',   color: 'var(--color-warning)' },
    info:        { background: 'var(--color-info-bg)',      color: 'var(--color-info)' },
    outline:     { background: 'transparent', color: 'var(--color-text-secondary)', border: '1px solid var(--color-border)' },
  };

  const sizes = {
    sm: { fontSize: '10px',                  padding: 'var(--padding-badge-sm)', height: '18px', gap: '4px' },
    md: { fontSize: 'var(--text-xs)',         padding: 'var(--padding-badge-md)', height: '22px', gap: '5px' },
    lg: { fontSize: 'var(--text-sm)',         padding: 'var(--padding-badge-lg)', height: '26px', gap: '6px' },
  };

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        fontFamily: 'var(--font-body)',
        fontWeight: 'var(--weight-medium)',
        borderRadius: 'var(--radius-badge)',
        letterSpacing: '0.01em',
        whiteSpace: 'nowrap',
        lineHeight: 1,
        ...variants[variant] || variants.default,
        ...sizes[size],
        ...extraStyle,
      }}
    >
      {dot && (
        <span style={{
          width: size === 'sm' ? '5px' : '6px',
          height: size === 'sm' ? '5px' : '6px',
          borderRadius: '50%',
          background: 'currentColor',
          flexShrink: 0,
        }} />
      )}
      {children}
    </span>
  );
}
