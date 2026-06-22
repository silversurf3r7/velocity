Use `Switch` for binary settings toggles — feature flags, notification preferences, accessibility settings.

```jsx
const [enabled, setEnabled] = React.useState(false);

// Basic
<Switch checked={enabled} onChange={setEnabled} label="Enable notifications" />

// Left-side label
<Switch checked={enabled} onChange={setEnabled} label="Dark mode" labelPosition="left" />

// Sizes
<Switch checked size="sm" label="Compact" />
<Switch checked size="md" label="Default" />
<Switch checked size="lg" label="Large touch target" />

// Disabled
<Switch checked={false} disabled label="Coming soon" />
```

**Notes**
- Thumb uses a spring easing (`var(--ease-spring)`) for a tactile slide feel.
- Checked state glows with a faint brand-orange ring via `box-shadow`.
- Keyboard accessible: Space / Enter toggles; add `tabIndex` from parent if needed.
