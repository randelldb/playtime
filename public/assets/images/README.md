# SVG Asset Pipeline

This project uses an SVG-first pipeline for mobile performance and low memory usage.

## Folder Structure
- `balloons/`
- `animals/`
- `vehicles/`
- `shapes/`
- `colors/`
- `icons/`
- `rewards/`
- `backgrounds/`

## Naming Convention
- `category-subject-variant.svg`
- Examples:
  - `balloon-blue.svg`
  - `animal-cat.svg`
  - `bg-clouds.svg`

Rules:
- lowercase
- kebab-case
- concise subject names
- one visual concept per file

## Performance Rules
- Prefer SVG over PNG for UI/flat illustrations.
- Keep path complexity low.
- Avoid embedded raster images inside SVG.
- Export with tight viewBox bounds.
- Use transparent backgrounds where possible.

## Theme Support
- Assets should work on light and dark backgrounds.
- Keep sufficient contrast in strokes and main fills.

## Animation Readiness
- Keep groups/layers logically separated in SVG for future motion.
