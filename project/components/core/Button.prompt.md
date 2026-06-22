Use `Button` for any clickable action — form submissions, dialog confirmations, inline actions in the chat composer or sidebar.

```jsx
// Primary CTA
<Button variant="primary" size="md">Start chatting</Button>

// With icon
<Button variant="secondary" iconLeft={<SendIcon />}>Send message</Button>

// Loading state
<Button variant="primary" loading>Thinking…</Button>

// Destructive
<Button variant="destructive" size="sm">Delete conversation</Button>
```

**Variants**
- `primary` — copper-orange fill. Use for the one main action per view.
- `secondary` — white/surface background + border. Secondary actions alongside a primary.
- `ghost` — no background. Toolbar items, sidebar actions, low-emphasis controls.
- `brand-ghost` — faint orange tint. Use when you need brand presence without full fill.
- `destructive` — red fill. Irreversible actions only.

**Notes**
- Buttons use `border-radius: full` (pill shape) to match Velocity's rounded aesthetic.
- The `loading` prop replaces the left icon with a spinning ring — keep the label visible.
- `pressed` state scales to `0.97` for tactile feel; hover lifts the shadow slightly.
