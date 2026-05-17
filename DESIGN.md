# Rajatlaxmii Makeup Artist & Saloon — Design Brief

**Tone**: Premium luxury Indian bridal makeup showcase with immersive 3D depth and celebrity artistry highlights.
**Aesthetic**: Warm beige-and-brown light theme with blurry glow effects, floating 3D objects, and gradient text accents.

## Palette (OKLCH)

| Token | OKLCH Value | Use |
|-------|-------------|-----|
| Background | 95.5 0.02 70 | Page background, cream warmth |
| Card | 93 0.04 72 | Card surfaces, soft beige |
| Primary (Gold) | 62 0.08 68 | Buttons, highlights, CTAs |
| Secondary (Taupe) | 70 0.05 60 | Hover states, soft accents |
| Foreground (Chocolate) | 35 0.03 24 | Text, deep contrast |
| Muted (Sand) | 88 0.03 75 | Dividers, subtle backgrounds |

## Typography

| Role | Font | Usage |
|------|------|-------|
| Display | Fraunces | Headlines, hero text, premium feel |
| Body | Lora | Content, testimonials, warm readability |
| Mono | GeistMono | Code, technical details |

## Structural Zones

| Zone | Background | Border | Treatment |
|------|-----------|--------|----------|
| Hero | Gradient warm cream to light beige with 3D objects | None | Full-width, floating animation, parallax |
| Header | Card (93 0.04 72) | Subtle border (85 0.02 72) | Sticky, minimal shadow, blurry backdrop |
| Content | Background (95.5 0.02 70) | None | Alternating card sections with glow |
| Footer | Muted (88 0.03 75) | Top border | Contact info, social links, map |

## Motion & Animation

- **Float**: Gentle vertical bob (3s, infinite) on hero elements
- **Rotate-3D**: Subtle Y-axis rotation (8s, infinite) on 3D background objects
- **Hover Glow**: Interactive elements expand glow on hover
- **Entrance**: Fade-in + stagger for cards on scroll
- **Parallax**: Hero background moves slower than foreground on scroll

## Signature Details

- **Blurry glow orbs**: Positioned behind sections with warm gold/taupe gradients
- **Gradient text**: Gold gradient on key headlines ("Rajatlaxmii," CTAs)
- **Floating action buttons**: WhatsApp (bottom-right, gold primary) and Instagram (bottom-left, secondary taupe)
- **Celebrity section**: Testimonial cards with animated entrance, premium testimonial styling
- **Maps integration**: Embedded Google Map showing Satara location with warm pin marker
- **Portfolio photos**: Grid of 10 bridal makeup portfolio images, visible and properly sized

## Component Patterns

- **Card**: Border-radius 16px, soft shadow (glow-warm), hover elevation + glow expansion
- **Button**: Primary (gold background, cream text), Secondary (taupe background, dark text), hover gradient shift
- **Input**: Cream background (93 0.04 72), border subtle, focus ring gold
- **Testimonial**: Card + avatar + quote + author name + animated entrance
- **Service tile**: Icon + title + description, hover 3D lift effect

## Constraints

- No harsh black shadows; use warm browns and transparent gold
- No primary color overuse; accent sparingly on CTAs and highlights
- No animations without purpose; all motion supports visual hierarchy and emotional engagement
- Mobile-first responsive design; 3D transforms degrade gracefully on smaller screens
- All portfolio photos must be visible, properly sized, and load efficiently

## Responsive Breakpoints

- **Mobile** (`sm:` < 640px): Single-column layout, reduced 3D complexity
- **Tablet** (`md:` 768px): Two-column grid, full 3D support
- **Desktop** (`lg:` 1024px): Full three-column grid, maximum 3D depth, parallel animations
