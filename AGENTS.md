# AI Development Instructions

This project is optimized for AI-assisted development with Codex.

Favor:
- reusable architecture
- small focused components
- strict TypeScript typing
- scalable systems
- low bundle size
- mobile-first development

Avoid:
- monolithic components
- unnecessary abstractions
- heavy dependencies
- overengineering
- large unstructured files

---

# Project Overview

This project is an educational web app with minigames for children aged 2–5.

Primary goals:
- educational
- extremely simple UX
- mobile-first
- fullscreen gameplay
- positive emotional feedback
- fast performance on low-end devices

The app should feel inspired by:
- Duplo
- Fisher Price
- Pok Pok
- Sago Mini

---

# Technical Stack

Required stack:
- Next.js App Router
- TypeScript
- TailwindCSS
- Framer Motion

Preferred:
- WebAudio API
- React hooks
- dynamic imports
- lightweight utilities

Avoid:
- Redux
- large game engines
- unnecessary libraries
- complex animation frameworks

---

# UX Rules

Always:
- use large touch targets
- use rounded shapes
- use bright friendly colors
- keep interfaces minimal
- provide instant feedback
- optimize for touch interaction
- support portrait mode first

Never:
- use tiny text
- create deep navigation
- add ads
- add timers
- add fail/game-over screens
- overload the screen
- create complex gestures

---

# Performance Rules

Optimize for:
- older Android tablets
- low memory devices
- low CPU devices

Rules:
- lazy load games
- minimize rerenders
- use dynamic imports
- keep bundle sizes small
- avoid unnecessary state
- avoid expensive animations
- prefer CSS transforms
- preload critical audio only

---

# Architecture Rules

Each minigame must:
- be isolated
- use shared systems
- use the shared GameShell
- use the shared reward system
- use the shared audio manager

Games should be located in:

/games/<game-name>

Shared systems:

/games/shared

---

# Folder Structure

/app
/components
/components/ui
/components/layout
/components/feedback
/components/audio
/games
/games/shared
/hooks
/lib
/store
/styles
/assets
/assets/audio
/assets/images

---

# Component Rules

Rules:
- keep components small
- prefer composition
- avoid giant files
- use strong typing
- colocate small helpers when logical

Preferred:
- one component per file
- reusable UI primitives
- isolated animation logic

---

# Styling Rules

Use:
- Tailwind utility classes
- design tokens
- consistent spacing
- rounded corners
- soft shadows

Avoid:
- hardcoded colors
- inline styles unless necessary
- inconsistent spacing systems

---

# Animation Rules

Animations should:
- feel playful
- be short
- be responsive
- not block gameplay

Preferred:
- bounce
- scale
- glow
- confetti
- soft shake

Avoid:
- long animations
- visually aggressive effects
- flashing effects

---

# Audio Rules

Audio should:
- be short
- low latency
- positive
- optional/mutable

Use:
- centralized AudioManager
- preloaded sounds
- lightweight audio assets

Avoid:
- autoplay music
- loud repetitive sounds

---

# Accessibility Rules

Support:
- keyboard navigation
- focus states
- screenreader basics
- high contrast

Touch targets must be large enough for toddlers.

---

# State Management Rules

Game states:
- idle
- intro
- playing
- success
- retry
- completed

Use TypeScript enums/types.

Avoid overly complex state management.

---

# Code Quality Rules

Always:
- use strict TypeScript
- avoid any types
- use clear naming
- remove dead code
- keep imports clean

Before finishing:
- lint changed files
- typecheck changed files
- ensure no console errors

---

# AI Workflow Rules

When implementing features:
1. build the smallest working version first
2. make systems reusable
3. avoid premature optimization
4. avoid speculative abstractions
5. prefer iterative improvements

Do not rewrite unrelated files.

Keep diffs focused and minimal.

---

# First Development Priorities

Build in this order:
1. project structure
2. shared layout system
3. GameShell
4. AudioManager
5. RewardSystem
6. first minigame
7. reusable game framework

Do not build multiple games at once initially.