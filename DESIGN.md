# Design Brief: ContractForge

## Visual Direction
Professional, clean SaaS aesthetic. Refined modern minimalism (Linear, Stripe aesthetic). Deep navy primary, warm accent. No decoration—confidence through clarity.

## Tone
Intentional, refined, authoritative. Legal workflows demand precision; design removes friction without sacrificing professionalism.

## Palette

| Token | Light | Dark | Purpose |
|-------|-------|------|---------|
| Primary | `0.35 0.15 260` (Deep Navy) | `0.72 0.18 260` | Authority, templates, primary actions |
| Accent | `0.62 0.18 35` (Warm Amber) | `0.72 0.20 35` | Signature flow, active states, highlights |
| Destructive | `0.58 0.21 24` (Warm Red) | `0.68 0.22 24` | Delete, warnings, critical actions |
| Neutral Base | `0.97–0.90` light / `0.12–0.15` dark | — | Cards, backgrounds, borders |

## Typography
- **Display**: Space Grotesk (distinctive, editorial)
- **Body**: DM Sans (clean, highly readable, modern)
- **Mono**: Courier New (signature inputs, code samples)

## Shape Language
Border radius: 0.5rem (8px). Measured, not soft. Shadows: subtle (`0 2px 8px, 0.08 opacity`) and elevated (`0 4px 16px, 0.12 opacity`).

## Structural Zones

| Zone | Treatment | Purpose |
|------|-----------|---------|
| Header | `bg-card` + `border-b` | Role toggle, navigation entry point |
| Sidebar | `bg-sidebar` | Template list, nav, admin controls |
| Content | `bg-background` | Main form, preview pane, vault grid |
| Template Vault | Cards: `bg-card` + `shadow-card` | Document items, sortable, elevate on hover |
| Signature Section | Subtle highlight, `bg-muted/50` | Typed name + date, minimal form |
| Footer | `bg-muted/40` + `border-t` | Legal copy, minimal |

## Component Patterns
- **Forms**: Inline labels, `bg-input` fields, `ring-primary` on focus
- **Buttons**: Primary (navy `bg-primary`), Secondary (muted), Destructive (red)
- **Cards**: Consistent elevation, padding 1.5rem, gap 1rem between sections
- **Template Builder**: Split pane (left editor, right preview), live sync

## Motion
Smooth transitions: `all 0.3s cubic-bezier(0.4, 0, 0.2, 1)` for interactive elements. No bouncing, no decorative animations.

## Dark Mode
Default theme. High contrast on dark backgrounds; elevated cards use `bg-card` (`0.15 0`) for readability.

## Differentiation
Dual-role UI toggle (Freelancer ↔ Admin) at header. Template builder with `{{PLACEHOLDER}}` live preview. Typed signature (name + date only) provides minimalist, professional alternative to visual drawing.

## Constraints
- No gradients, no decorative orbs, no glassmorphism
- Maximum 5 colors (primary, accent, destructive, success, neutral)
- Semantic naming only (no arbitrary colors)
- Dark mode preferred; light mode supports full contrast
- Zone separation via background or border, never just text weight
