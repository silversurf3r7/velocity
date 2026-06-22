Use `Avatar` to represent a human user or the Velocity AI agent in chat threads, sidebars, and settings.

```jsx
// Human user (initials)
<Avatar name="Sarah Chen" size="md" />

// Human user with photo
<Avatar src="/avatars/sarah.jpg" name="Sarah Chen" size="lg" />

// AI avatar (Velocity V-mark)
<Avatar isAI size="md" />

// Size progression
<Avatar isAI size="xs" />
<Avatar isAI size="sm" />
<Avatar isAI size="md" />
<Avatar isAI size="lg" />
<Avatar isAI size="xl" />
```

**Rendering priority:** `src` (photo) → `isAI` (V-mark) → initials from `name`.

**Notes**
- `isAI` avatars use `border-radius: var(--radius-avatar-ai)` (rounded square) to visually distinguish them from circular human avatars.
- Always pass `name` even when `src` is set — it becomes the `alt` attribute.
- Sizes: xs=20, sm=28, md=36, lg=44, xl=56px.
