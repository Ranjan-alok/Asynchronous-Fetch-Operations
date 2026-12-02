# Day 4 – Mobile Breakpoint Layouts

A mobile-first responsive layout demo built with React, TypeScript, Vite, and CSS.

## Features

- Mobile-first CSS with tablet, desktop, and large-desktop breakpoints.
- Responsive navigation with an accessible mobile menu toggle.
- One-column, two-column, and three-column card layouts.
- Hover effects only on devices that support accurate hovering.
- Touch-friendly controls and active-state feedback for touch devices.
- Keyboard focus indicators and reduced-motion support.

## Breakpoints

| Screen | CSS breakpoint | Card layout |
| --- | --- | --- |
| Mobile | Base styles, below 768px | 1 column |
| Tablet | 768px and above | 2 columns |
| Desktop | 1024px and above | 3 columns |
| Large desktop | 1440px and above | Wider outer spacing, content remains constrained |

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Create a production build

```bash
npm run build
npm run preview
```

## Push this folder to an existing GitHub repository

Run these commands from the root of your existing repository, not from inside `Day4`:

```bash
git add Day4/
git commit -m "Add Day 4 mobile breakpoint layouts"
git push
```

If this folder is the repository root, use `git add .` instead of `git add Day4/`.
