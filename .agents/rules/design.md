---
trigger: glob
globs: "*.html, *.css, *.ts"
description: "Design tokens and UI rules for the UI files."
---

# Design Rules

## Visual Style
Use a Vercel-style dark monochrome palette across all pages.
Do not add bright gradients or decorative clutter.

## Design Tokens
- Background color: `#000000`
- Primary text color: `#FFFFFF`
- Muted text color: `#888888`
- Sans font: `Inter` or `Geist`
- Monospace font: `Geist Mono` or system monospace
- Spacing scale: multiples of `4px` and `8px`
- Breakpoints: `640px`, `768px`, and `1024px`

## Components and Accessibility
Build custom components with semantic HTML and CSS.
Do not use external component libraries.
Meet WCAG 2.1 AA contrast and keyboard navigation standards on every page.
Test all interactive elements with keyboard focus before you commit.
