import React from 'react';

/**
 * Switch — binary toggle for settings and inline boolean controls.
 */
export function Switch({
  checked = false,
  onChange,
  disabled = false,
  size = 'md',
  label,
  labelPosition = 'right',
  style: extraStyle,
  id,
}) {
  const switchId = id || React.useId();
  const [hovered, setHovered] = React.useState(false);

  const dims = {
    sm: { w: 30, h: 18, thumb: 14, offset: 2 },
    md: { w: 38, h: 22, thumb: 18, offset: 2 },
    lg: { w: 48, h: 28, thumb: 22, offset: 3 },
  }[size];

  const trackStyle = {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    width: dims.w,
    height: dims.h,
    borderRadius: 9999,
    background: checked
      ? (hovered ? 'var(--color-brand-600)' : 'var(--color-brand-500)')
      : (hovered ? 'var(--color-neutral-400)' : 'var(--color-neutral-300)'),
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    transition: 'background-color 200ms var(--ease-default)',
    flexShrink: 0,
    boxShadow: checked && !disabled ? '0 0 0 2px var(--color-brand-100)' : 'none',
    outline: 'none',
  };

  const thumbStyle = {
    position: 'absolute',
    left: checked ? dims.w - dims.thumb - dims.offset : dims.offset,
    width: dims.thumb,
    height: dims.thumb,
    borderRadius: '50%',
    background: 'white',
    boxShadow: '0 1px 4px rgba(0,0,0,0.18), 0 0.5px 1px rgba(0,0,0,0.10)',
    transition: `left 220ms var(--ease-spring)`,
    pointerEvents: 'none',
  };

  const labelStyle = {
    fontFamily: 'var(--font-body)',
    fontSize: size === 'sm' ? 'var(--text-sm)' : 'var(--text-base)',
    color: disabled ? 'var(--color-text-disabled)' : 'var(--color-text-primary)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    userSelect: 'none',
    lineHeight: 'var(--leading-normal)',
  };

  const handleToggle = () => {
    if (!disabled) onChange?.(!checked);
  };

  return (
    <label
      htmlFor={switchId}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size === 'sm' ? '8px' : '10px',
        flexDirection: labelPosition === 'left' ? 'row-reverse' : 'row',
        cursor: disabled ? 'not-allowed' : 'pointer',
        ...extraStyle,
      }}
    >
      <div
        id={switchId}
        role="switch"
        aria-checked={checked}
        tabIndex={disabled ? -1 : 0}
        style={trackStyle}
        onClick={handleToggle}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); handleToggle(); } }}
      >
        <span style={thumbStyle} />
      </div>
      {label && <span style={labelStyle}>{label}</span>}
    </label>
  );
}
