# Action Background Animation Plan

## Information Gathered:
- React/Vite project with Tailwind CSS and Framer Motion
- Dark theme with accent colors (--accent: #FEF580, --texas-yellow: #D4A012)
- Hero component already has basic animated background with gradient and blurred circles
- Uses framer-motion for animations
- CSS variables defined in index.css for background, accent colors

## Plan:
- [x] `src/components/ActionBackground.tsx` - Create a new animated action background component with:
  - [x] Animated floating particles
  - [x] Dynamic gradient orbs with smooth animations
  - [x] Grid pattern overlay
  - [x] Animated geometric shapes
  - [x] Interactive mouse movement effects
- [x] `src/components/Hero.tsx` - Update Hero to use the new ActionBackground component

## Implementation Steps:
1. [x] Create ActionBackground.tsx with multiple layered animations
2. [x] Update Hero.tsx to include the new background component

## Followup Steps:
- [x] Test the animations work smoothly
- [x] Ensure performance is good (use CSS transforms, GPU acceleration)
