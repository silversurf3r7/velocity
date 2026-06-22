Use `Badge` to surface status, model names, counts, or categorical labels.

```jsx
// Model name label
<Badge variant="brand">Claude 3.5 Sonnet</Badge>

// Status with dot indicator
<Badge variant="success" dot>Online</Badge>
<Badge variant="warning" dot>Degraded</Badge>
<Badge variant="error"   dot>Outage</Badge>

// Counts / meta
<Badge variant="default" size="sm">12</Badge>
<Badge variant="outline">Beta</Badge>
```

**Variants**
- `default` — neutral gray. General labels and counts.
- `brand` / `brand-fill` — copper-orange. Model names, AI-generated labels.
- `success` / `error` / `warning` / `info` — semantic status.
- `outline` — transparent with border. Secondary meta information.

**Notes**
- Use `dot` for live-status indicators alongside text.
- Keep badge text short (1–3 words). Long strings should use a `Tag` instead.
