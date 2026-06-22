import React from 'react';

/**
 * Button — primary interactive element across Velocity UI.
 * Variants: primary, secondary, ghost, destructive.
 * Sizes: sm, md, lg. Supports loading spinner and left/right icons.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  iconLeft,
  iconRight,
  onClick,
  type = 'button',
  fullWidth = false,
  style: extraStyle,
  ...props
}) {
  const [hovered, setHovered] = React.useState(false);
  const [pressed, setPressed] = React.useState(false);

  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    fontFamily: 'var(--font-body)',
    fontWeight: 'var(--weight-medium)',
    letterSpacing: 'var(--tracking-snug)',
    borderRadius: 'var(--radius-button)',
    border: '1px solid transparent',
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    transition: 'background-color 120ms ease, color 120ms ease, border-color 120ms ease, box-shadow 120ms ease',
    whiteSpace: 'nowrap',
    width: fullWidth ? '100%' : undefined,
    outline: 'none',
    textDecoration: 'none',
    userSelect: 'none',
    flexShrink: 0,
    transform: pressed && !disabled && !loading ? 'scale(0.97)' : 'scale(1)',
    lineHeight: 1,
  };

  const sizes = {
    sm: { fontSize: 'var(--text-sm)',  padding: 'var(--padding-btn-sm)', height: '30px' },
    md: { fontSize: 'var(--text-base)',padding: 'var(--padding-btn-md)', height: '38px' },
    lg: { fontSize: 'var(--text-md)',  padding: 'var(--padding-btn-lg)', height: '46px' },
  };

  const variantStyle = () => {
    switch (variant) {
      case 'primary':
        return {
          background: hovered ? 'var(--color-interactive-hover)' : 'var(--color-interactive)',
          color: 'var(--color-text-on-brand)',
          boxShadow: hovered ? 'var(--shadow-md)' : 'var(--shadow-xs)',
        };
      case 'secondary':
        return {
          background: hovered ? 'var(--color-bg-sidebar)' : 'var(--color-surface)',
          color: 'var(--color-text-primary)',
          border: '1px solid var(--color-border)',
          boxShadow: hovered ? 'var(--shadow-sm)' : 'var(--shadow-xs)',
        };
      case 'ghost':
        return {
          background: hovered ? 'var(--color-interactive-subtle-hover)' : 'transparent',
          color: hovered ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
        };
      case 'brand-ghost':
        return {
          background: hovered ? 'var(--color-interactive-subtle-hover)' : 'var(--color-interactive-subtle)',
          color: 'var(--color-brand-600)',
        };
      case 'destructive':
        return {
          background: hovered ? '#A8381F' : 'var(--color-error)',
          color: 'white',
          boxShadow: hovered ? 'var(--shadow-sm)' : 'none',
        };
      default:
        return {};
    }
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      style={{ ...base, ...sizes[size], ...variantStyle(), ...extraStyle }}
      {...props}
    >
      {loading && (
        <span style={{
          width: size === 'sm' ? '12px' : '14px',
          height: size === 'sm' ? '12px' : '14px',
          border: '2px solid currentColor',
          borderTopColor: 'transparent',
          borderRadius: '50%',
          animation: 'vcb-spin 0.65s linear infinite',
          display: 'inline-block',
          flexShrink: 0,
        }} />
      )}
      {iconLeft && !loading && (
        <span style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>{iconLeft}</span>
      )}
      {children}
      {iconRight && (
        <span style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>{iconRight}</span>
      )}
    </button>
  );
}
