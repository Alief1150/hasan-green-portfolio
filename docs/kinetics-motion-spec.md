# Kinetics Motion Specification

This file defines how the Hasan Green Portfolio uses Kinetics-inspired motion.

## Purpose

- Use Kinetics by Colorion as a reference only.
- Do not install a heavy motion package.
- Implement the behavior with lightweight local React and CSS.

## Core Motion Language

- Default to `transform` and `opacity`.
- Preferred easing for reveals: `cubic-bezier(0.16, 1, 0.3, 1)`.
- Preferred easing for spring-like settle: `cubic-bezier(0.34, 1.56, 0.64, 1)`.
- Preferred easing for toasts: `cubic-bezier(0.18, 1.25, 0.4, 1)`.
- Respect `prefers-reduced-motion` everywhere.
- Disable magnetic and heavier hover motion on touch devices.
- No scroll hijacking.
- No heavy infinite animation loops.
- No Framer Motion, GSAP, anime.js, or other large animation libraries.

## Required Local Components

### 1. KineticNavbar

- Sits naturally near the top on initial load.
- Morphs into a rounded floating pill after scroll.
- Uses `transform`, `opacity`, `background`, `border-radius`, and `box-shadow`.
- Must stay stable on mobile.
- Mobile menu must not create horizontal overflow.

### 2. KineticHeroText

- Hero words fade and slide in with staggered timing.
- Uses `translateY()` and `opacity`.
- Uses `cubic-bezier(0.16, 1, 0.3, 1)`.
- Must support reduced motion.

### 3. KineticMagneticButton

Used for primary CTA buttons only.

- Explore Projects
- Contact Hasan
- View Impact
- Live Experiment CTA

Behavior:

- On desktop pointer devices, button moves subtly toward the cursor.
- Max movement: 6px to 10px.
- Disabled on touch devices and reduced motion.
- Resets on pointer leave.
- Keeps keyboard accessibility intact.

### 4. KineticRippleButton

Used for compact action buttons.

- Media Open / Share / Copy
- Social buttons
- Gallery previous / next / dots

Behavior:

- Ripple starts from the click point.
- Ripple is clipped by the button.
- Ripple uses low-opacity green/cream.
- Ripple node is removed after animation.
- No layout shift.

### 5. KineticToast

Used for copy/share feedback.

- Text example: `Copied`
- Uses `aria-live="polite"`
- Initial: `translateY(12px) scale(0.96)` and `opacity: 0`
- Visible: `translateY(0) scale(1)` and `opacity: 1`
- Auto-hide after 1.5s to 2s

### 6. KineticNumberBump

Used when a number reveals or changes.

- Bump once with `scale(1.18) translateY(-4px)`
- Settle with `cubic-bezier(0.34, 1.56, 0.64, 1)`
- Do not invent fake scientific or impact metrics

### 7. KineticLiveExperiment

- Includes an interactive symbolic energy card.
- Uses a local button such as `Generate pulse`.
- On trigger:
  - energy bar fills briefly
  - number bumps
  - subtle pulse particles animate
  - status text changes temporarily
- Labels stay symbolic:
  - `Concept demo`
  - `Interactive visualization`
  - `Symbolic energy pulse`

### 8. KineticGrowthPath

- Vertical editorial timeline
- Cards reveal one by one on scroll
- Slight alternating desktop offsets only
- Single-column mobile stacking
- Fade + translateY reveal

### 9. KineticMediaCards

Each card includes:

- Open
- Share
- Copy
- Ripple feedback
- Copy toast
- Accessible labels
- `target="_blank"`
- `rel="noreferrer noopener"`

Share behavior:

- Use `navigator.share` when available
- Fallback to copying the URL

### 10. KineticGallery

- Stable aspect ratio
- Lazy-load below-the-fold images
- Transform-based slide transitions
- Ripple previous/next controls
- Dots/progress indicator
- No layout shift

## Local Implementation Plan

Reusable local helpers/components:

- `useScrollReveal`
- `MagneticButton`
- `RippleButton`
- `CopyToast`
- `KineticStat`
- `KineticSection`

Apply them to:

- navbar
- hero
- live experiment
- growth path
- media cards
- gallery
- contact CTA

## Performance Constraints

- Use Bun, not npm.
- Keep the Lovable boilerplate structure as the base.
- Keep Infinity Green and Reenergy as the main focus.
- Target PageSpeed 90+.
- Keep motion GPU-friendly and low-cost.
