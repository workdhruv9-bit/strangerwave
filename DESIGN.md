# StrangerWave Design Brief

**Purpose:** Premium Omegle-style random video chat platform — instant global stranger connection with professional, futuristic aesthetic.

**Tone:** Tech-forward, playful yet sophisticated, premium startup energy.

**Differentiation:** Glassmorphic surface treatment + neon blue/purple interplay + floating particle system = distinctive tech product.

## Palette

| Token | OKLCH | Usage |
|-------|-------|-------|
| Background | 0.06 0 0 | Near-black canvas (#0a0a0f) |
| Foreground | 0.95 0 0 | High-contrast white text |
| Primary (Neon Blue) | 0.6 0.2 250 | Buttons, links, accents, glows |
| Secondary (Deep Purple) | 0.4 0.15 280 | Supporting accents, alt actions |
| Card | 0.1 0 0 | Glassmorphic panels base |
| Muted | 0.18 0 0 | Secondary surfaces, inactive states |
| Border | 0.2 0 0 | Subtle dividers, frame lines |
| Accent | 0.6 0.2 250 | Interactive highlights |

## Typography

| Layer | Font | Scale | Weight |
|-------|------|-------|--------|
| Display | Inter | 32–48px | 700 |
| Body | Inter | 14–16px | 400 |
| UI | Inter | 12–14px | 500–600 |

## Elevation & Depth

**Structural Zones:**
- **Header:** `.glass` with neon blue border accent
- **Hero:** Near-black background + floating particle overlay
- **Cards/Panels:** `.glass` + `.neon-glow` for interactive elevation
- **CTAs:** Gradient neon blue-to-purple with smooth hover scale
- **Footer:** Minimal text on background, semi-transparent divider

## Structural Zones

| Zone | Treatment | Purpose |
|------|-----------|----------|
| Navigation | Glass panel, floating | Premium header |
| Hero | Particles + gradient overlay | Immersive entry |
| Content Cards | Glass + glow on hover | Focusable interaction |
| Video Preview | Rounded glass frame | Showcase camera feed |
| Buttons | Neon gradient + scale | Clear hierarchy |
| Modal/Overlay | Backdrop blur + glass | Focused attention |

## Spacing & Rhythm

- **Base unit:** 4px
- **Compact:** 8px (UI controls)
- **Standard:** 16px (card padding, section gaps)
- **Spacious:** 24–32px (vertical rhythm)

## Component Patterns

- **Buttons:** Semantic `.primary` (neon blue), `.secondary` (purple), `.ghost` (text only); all scale on hover
- **Cards:** `.glass` base + `.neon-glow` on interactive state
- **Inputs:** Transparent background, white/10 border, neon focus ring
- **Modals:** Centered, glass frame, backdrop blur parent
- **Badges:** Pill-shaped, muted background, semantic color foreground

## Motion

- **Transitions:** `.transition-smooth` (0.3s cubic-bezier for all state changes)
- **Particle System:** Floating, easing, 3–5s duration (Framer Motion)
- **Button Hover:** Scale 1.05, shadow intensify
- **Load State:** Subtle pulse or skeleton glow
- **Match Found:** Scale in + fade, confetti optional

## Constraints

- No arbitrary colors; use token palette only
- No double-blur (parent + child); use single layer
- Neon accents used sparingly; avoid rainbow effects
- Animations choreographed; no scattered micro-animations
- Mobile-first; test at 375px baseline
- Dark mode exclusively; no light mode variant

## Signature Detail

Floating particle animation in hero — ethereal, semi-transparent orbs with gentle parallax, reinforcing "surfing the web" metaphor. Particles interact with neon accent color at interaction points (mouse proximity or button hover triggers local glow).
