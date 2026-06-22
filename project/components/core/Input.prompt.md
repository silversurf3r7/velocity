Use `Input` for single-line text fields — search bars, settings fields, form inputs. For the main chat composer, build a bespoke textarea.

```jsx
// Basic
<Input placeholder="Search conversations…" fullWidth />

// With label and hint
<Input label="Email address" type="email" hint="We'll never share your email." fullWidth />

// With adornments
<Input prefix="$" suffix="USD" placeholder="0.00" size="sm" />

// Error state
<Input
  label="Username"
  value={name}
  onChange={e => setName(e.target.value)}
  error="Username already taken"
  fullWidth
/>
```

**States:** default → focused (orange border + ring) → error (red border + ring) → disabled (muted bg).

**Notes**
- Always pass `fullWidth` when the input lives inside a flex/grid container.
- Error and hint share the same slot below the field; error takes priority.
- For password inputs consider adding a visibility-toggle suffix icon.
