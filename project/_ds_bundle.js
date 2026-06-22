/* @ds-bundle: {"format":3,"namespace":"VelocityDesignSystem_59a5b1","components":[{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"Switch","sourcePath":"components/core/Switch.jsx"}],"sourceHashes":{"components/core/Avatar.jsx":"eee10d7889bc","components/core/Badge.jsx":"43c259429fef","components/core/Button.jsx":"d9cda257aba3","components/core/Input.jsx":"8f12a1afd825","components/core/Switch.jsx":"c34ec783105e"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.VelocityDesignSystem_59a5b1 = window.VelocityDesignSystem_59a5b1 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Avatar.jsx
try { (() => {
/**
 * Avatar — user or AI identity mark.
 * Pass `isAI` to render the Velocity AI glyph.
 * Pass `src` for photo avatars; otherwise shows initials.
 */
function Avatar({
  src,
  name,
  size = 'md',
  shape = 'circle',
  isAI = false,
  style: extraStyle
}) {
  const px = {
    xs: 20,
    sm: 28,
    md: 36,
    lg: 44,
    xl: 56
  }[size] || 36;
  const initials = n => {
    if (!n) return '?';
    const parts = n.trim().split(/\s+/);
    return parts.length >= 2 ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase() : n.slice(0, 2).toUpperCase();
  };
  const fontSize = px <= 20 ? '9px' : px <= 28 ? '11px' : px <= 36 ? '13px' : px <= 44 ? '15px' : '18px';
  const borderRadius = isAI ? 'var(--radius-avatar-ai)' : shape === 'rounded' ? 'var(--radius-md)' : 'var(--radius-avatar)';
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
    ...extraStyle
  };
  if (src) {
    return /*#__PURE__*/React.createElement("div", {
      style: base
    }, /*#__PURE__*/React.createElement("img", {
      src: src,
      alt: name || 'avatar',
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      }
    }));
  }
  if (isAI) {
    const s = Math.round(px * 0.46);
    return /*#__PURE__*/React.createElement("div", {
      style: base
    }, /*#__PURE__*/React.createElement("svg", {
      width: s,
      height: s,
      viewBox: "0 0 24 24",
      fill: "none",
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M5 7L12 19L19 7",
      stroke: "white",
      strokeWidth: "3",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: base
  }, initials(name));
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
/**
 * Badge — compact status/label pill.
 * Variants map to semantic intent colors.
 */
function Badge({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  style: extraStyle
}) {
  const variants = {
    default: {
      background: 'var(--color-neutral-200)',
      color: 'var(--color-text-secondary)'
    },
    subtle: {
      background: 'var(--color-neutral-100)',
      color: 'var(--color-text-tertiary)',
      border: '1px solid var(--color-border)'
    },
    brand: {
      background: 'var(--color-brand-100)',
      color: 'var(--color-brand-700)'
    },
    'brand-fill': {
      background: 'var(--color-brand-500)',
      color: 'white'
    },
    success: {
      background: 'var(--color-success-bg)',
      color: 'var(--color-success)'
    },
    error: {
      background: 'var(--color-error-bg)',
      color: 'var(--color-error)'
    },
    warning: {
      background: 'var(--color-warning-bg)',
      color: 'var(--color-warning)'
    },
    info: {
      background: 'var(--color-info-bg)',
      color: 'var(--color-info)'
    },
    outline: {
      background: 'transparent',
      color: 'var(--color-text-secondary)',
      border: '1px solid var(--color-border)'
    }
  };
  const sizes = {
    sm: {
      fontSize: '10px',
      padding: 'var(--padding-badge-sm)',
      height: '18px',
      gap: '4px'
    },
    md: {
      fontSize: 'var(--text-xs)',
      padding: 'var(--padding-badge-md)',
      height: '22px',
      gap: '5px'
    },
    lg: {
      fontSize: 'var(--text-sm)',
      padding: 'var(--padding-badge-lg)',
      height: '26px',
      gap: '6px'
    }
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      fontFamily: 'var(--font-body)',
      fontWeight: 'var(--weight-medium)',
      borderRadius: 'var(--radius-badge)',
      letterSpacing: '0.01em',
      whiteSpace: 'nowrap',
      lineHeight: 1,
      ...(variants[variant] || variants.default),
      ...sizes[size],
      ...extraStyle
    }
  }, dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: size === 'sm' ? '5px' : '6px',
      height: size === 'sm' ? '5px' : '6px',
      borderRadius: '50%',
      background: 'currentColor',
      flexShrink: 0
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — primary interactive element across Velocity UI.
 * Variants: primary, secondary, ghost, destructive.
 * Sizes: sm, md, lg. Supports loading spinner and left/right icons.
 */
function Button({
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
    lineHeight: 1
  };
  const sizes = {
    sm: {
      fontSize: 'var(--text-sm)',
      padding: 'var(--padding-btn-sm)',
      height: '30px'
    },
    md: {
      fontSize: 'var(--text-base)',
      padding: 'var(--padding-btn-md)',
      height: '38px'
    },
    lg: {
      fontSize: 'var(--text-md)',
      padding: 'var(--padding-btn-lg)',
      height: '46px'
    }
  };
  const variantStyle = () => {
    switch (variant) {
      case 'primary':
        return {
          background: hovered ? 'var(--color-interactive-hover)' : 'var(--color-interactive)',
          color: 'var(--color-text-on-brand)',
          boxShadow: hovered ? 'var(--shadow-md)' : 'var(--shadow-xs)'
        };
      case 'secondary':
        return {
          background: hovered ? 'var(--color-bg-sidebar)' : 'var(--color-surface)',
          color: 'var(--color-text-primary)',
          border: '1px solid var(--color-border)',
          boxShadow: hovered ? 'var(--shadow-sm)' : 'var(--shadow-xs)'
        };
      case 'ghost':
        return {
          background: hovered ? 'var(--color-interactive-subtle-hover)' : 'transparent',
          color: hovered ? 'var(--color-text-primary)' : 'var(--color-text-secondary)'
        };
      case 'brand-ghost':
        return {
          background: hovered ? 'var(--color-interactive-subtle-hover)' : 'var(--color-interactive-subtle)',
          color: 'var(--color-brand-600)'
        };
      case 'destructive':
        return {
          background: hovered ? '#A8381F' : 'var(--color-error)',
          color: 'white',
          boxShadow: hovered ? 'var(--shadow-sm)' : 'none'
        };
      default:
        return {};
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled || loading,
    onClick: onClick,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => {
      setHovered(false);
      setPressed(false);
    },
    onMouseDown: () => setPressed(true),
    onMouseUp: () => setPressed(false),
    style: {
      ...base,
      ...sizes[size],
      ...variantStyle(),
      ...extraStyle
    }
  }, props), loading && /*#__PURE__*/React.createElement("span", {
    style: {
      width: size === 'sm' ? '12px' : '14px',
      height: size === 'sm' ? '12px' : '14px',
      border: '2px solid currentColor',
      borderTopColor: 'transparent',
      borderRadius: '50%',
      animation: 'vcb-spin 0.65s linear infinite',
      display: 'inline-block',
      flexShrink: 0
    }
  }), iconLeft && !loading && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      flexShrink: 0
    }
  }, iconLeft), children, iconRight && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      flexShrink: 0
    }
  }, iconRight));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — single-line text field. Supports prefix/suffix adornments,
 * error state, and size variants. For multi-line use Composer.
 */
function Input({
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
    gap: '4px'
  };
  const fieldStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    borderRadius: 'var(--radius-input)',
    border: `1px solid ${error ? 'var(--color-error)' : focused ? 'var(--color-brand-400)' : 'var(--color-border)'}`,
    background: disabled ? 'var(--color-bg-sidebar)' : 'var(--color-surface)',
    boxShadow: error && focused ? 'var(--ring-focus-error)' : focused ? 'var(--ring-focus)' : 'var(--shadow-xs)',
    transition: 'border-color 120ms ease, box-shadow 120ms ease',
    width: fullWidth ? '100%' : undefined,
    padding: size === 'sm' ? 'var(--padding-input-sm)' : size === 'lg' ? 'var(--padding-input-lg)' : 'var(--padding-input-md)',
    boxSizing: 'border-box',
    cursor: disabled ? 'not-allowed' : 'text'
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
    ...inputStyle
  };
  const adornStyle = {
    flexShrink: 0,
    color: 'var(--color-text-tertiary)',
    fontSize: size === 'sm' ? 'var(--text-xs)' : 'var(--text-sm)',
    display: 'inline-flex',
    alignItems: 'center'
  };
  const handleFocus = e => {
    setFocused(true);
    onFocusProp?.(e);
  };
  const handleBlur = e => {
    setFocused(false);
    onBlurProp?.(e);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...containerStyle,
      ...extraStyle
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--weight-medium)',
      color: 'var(--color-text-primary)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: fieldStyle
  }, prefix && /*#__PURE__*/React.createElement("span", {
    style: adornStyle
  }, prefix), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: type,
    value: value,
    defaultValue: defaultValue,
    onChange: onChange,
    placeholder: placeholder,
    disabled: disabled,
    readOnly: readOnly,
    onFocus: handleFocus,
    onBlur: handleBlur,
    style: innerInputStyle
  }, props)), suffix && /*#__PURE__*/React.createElement("span", {
    style: adornStyle
  }, suffix)), (error || hint) && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--text-xs)',
      color: error ? 'var(--color-error)' : 'var(--color-text-tertiary)',
      lineHeight: 'var(--leading-normal)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/Switch.jsx
try { (() => {
/**
 * Switch — binary toggle for settings and inline boolean controls.
 */
function Switch({
  checked = false,
  onChange,
  disabled = false,
  size = 'md',
  label,
  labelPosition = 'right',
  style: extraStyle,
  id
}) {
  const switchId = id || React.useId();
  const [hovered, setHovered] = React.useState(false);
  const dims = {
    sm: {
      w: 30,
      h: 18,
      thumb: 14,
      offset: 2
    },
    md: {
      w: 38,
      h: 22,
      thumb: 18,
      offset: 2
    },
    lg: {
      w: 48,
      h: 28,
      thumb: 22,
      offset: 3
    }
  }[size];
  const trackStyle = {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    width: dims.w,
    height: dims.h,
    borderRadius: 9999,
    background: checked ? hovered ? 'var(--color-brand-600)' : 'var(--color-brand-500)' : hovered ? 'var(--color-neutral-400)' : 'var(--color-neutral-300)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    transition: 'background-color 200ms var(--ease-default)',
    flexShrink: 0,
    boxShadow: checked && !disabled ? '0 0 0 2px var(--color-brand-100)' : 'none',
    outline: 'none'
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
    pointerEvents: 'none'
  };
  const labelStyle = {
    fontFamily: 'var(--font-body)',
    fontSize: size === 'sm' ? 'var(--text-sm)' : 'var(--text-base)',
    color: disabled ? 'var(--color-text-disabled)' : 'var(--color-text-primary)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    userSelect: 'none',
    lineHeight: 'var(--leading-normal)'
  };
  const handleToggle = () => {
    if (!disabled) onChange?.(!checked);
  };
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: switchId,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: size === 'sm' ? '8px' : '10px',
      flexDirection: labelPosition === 'left' ? 'row-reverse' : 'row',
      cursor: disabled ? 'not-allowed' : 'pointer',
      ...extraStyle
    }
  }, /*#__PURE__*/React.createElement("div", {
    id: switchId,
    role: "switch",
    "aria-checked": checked,
    tabIndex: disabled ? -1 : 0,
    style: trackStyle,
    onClick: handleToggle,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onKeyDown: e => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        handleToggle();
      }
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: thumbStyle
  })), label && /*#__PURE__*/React.createElement("span", {
    style: labelStyle
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Switch.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Switch = __ds_scope.Switch;

})();
