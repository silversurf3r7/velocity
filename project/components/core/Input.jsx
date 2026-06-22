import React from 'react';

/**
 * Input — single-line text field. Supports prefix/suffix adornments,
 * error state, and size variants. For multi-line use Composer.
 */
export function Input({
  value,
  defaultValue,
  onChange,
  onFocus: onFocusProp,
  onBlur: onBlurProp,
  placeholder,
  type = 'text',
  size = 'md',
  disabled = false,
  readOnly = false,
  error,
  hint,
  label,
  prefix,
  suffix,
  fullWidth = false,
  id,
  style: extraStyle,
  inputStyle,
  ...props
}) {
  const [focused, setFocused] = React.useState(false);
  const inputId = id || React.useId();

  const containerStyle = {
    display: fullWidth ? 'block' : 'inline-flex',
    flexDirection: 'column',
    gap: '4px',
  };

  const fieldStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    borderRadius: 'var(--radius-input)',
    border: `1px solid ${
      error ? 'var(--color-error)' :
      focused ? 'var(--color-brand-400)' :
      'var(--color-border)'
    }`,
    background: disabled ? 'var(--color-bg-sidebar)' : 'var(--color-surface)',
    boxShadow: error && focused
      ? 'var(--ring-focus-error)'
      : focused
      ? 'var(--ring-focus)'
      : 'var(--shadow-xs)',
    transition: 'border-color 120ms ease, box-shadow 120ms ease',
    width: fullWidth ? '100%' : undefined,
    padding: size === 'sm'
      ? 'var(--padding-input-sm)'
      : size === 'lg'
      ? 'var(--padding-input-lg)'
      : 'var(--padding-input-md)',
    boxSizing: 'border-box',
    cursor: disabled ? 'not-allowed' : 'text',
  };

  const innerInputStyle = {
    flex: 1,
    minWidth: 0,
    border: 'none',
    outline: 'none',
    background: 'transparent',
    fontFamily: 'var(--font-body)',
    fontSize: size === 'sm' ? 'var(--text-sm)' : size === 'lg' ? 'var(--text-md)' : 'var(--text-base)',
    color: disabled ? 'var(--color-text-disabled)' : 'var(--color-text-primary)',
    cursor: disabled ? 'not-allowed' : undefined,
    lineHeight: 'var(--leading-normal)',
    ...inputStyle,
  };

  const adornStyle = {
    flexShrink: 0,
    color: 'var(--color-text-tertiary)',
    fontSize: size === 'sm' ? 'var(--text-xs)' : 'var(--text-sm)',
    display: 'inline-flex',
    alignItems: 'center',
  };

  const handleFocus = (e) => { setFocused(true); onFocusProp?.(e); };
  const handleBlur  = (e) => { setFocused(false); onBlurProp?.(e); };

  return (
    <div style={{ ...containerStyle, ...extraStyle }}>
      {label && (
        <label
          htmlFor={inputId}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-sm)',
            fontWeight: 'var(--weight-medium)',
            color: 'var(--color-text-primary)',
          }}
        >
          {label}
        </label>
      )}
      <div style={fieldStyle}>
        {prefix && <span style={adornStyle}>{prefix}</span>}
        <input
          id={inputId}
          type={type}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={innerInputStyle}
          {...props}
        />
        {suffix && <span style={adornStyle}>{suffix}</span>}
      </div>
      {(error || hint) && (
        <p style={{
          margin: 0,
          fontSize: 'var(--text-xs)',
          color: error ? 'var(--color-error)' : 'var(--color-text-tertiary)',
          lineHeight: 'var(--leading-normal)',
        }}>
          {error || hint}
        </p>
      )}
    </div>
  );
}
