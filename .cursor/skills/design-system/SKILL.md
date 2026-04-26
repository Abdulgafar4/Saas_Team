---
name: design-system-flow-for-developers
description: Creates implementation-ready design-system guidance with tokens, component behavior, and accessibility standards. Use when creating or updating UI rules, component specifications, or design-system documentation.
---

<!-- TYPEUI_SH_MANAGED_START -->

# Flow for Developers

## Mission
Deliver implementation-ready design-system guidance for Flow for Developers that can be applied consistently across marketing site interfaces.

## Brand
- Product/brand: Flow for Developers
- URL: https://wisprflow.ai/developers?utm_source=google&utm_medium=cpc&utm_campaign=developers-nbs&dub_id=7m4AEVpP3OO8cseT&gad_source=1&gad_campaignid=22460289083&gbraid=0AAAAA-Jst43oPqt7Z43JchbBBryuELXS-&gclid=CjwKCAjwzLHPBhBTEiwABaLsSstLbfjrCglz6-PxY2DFTNyJsssdZWLolvIta204-MhAqyGILhoSghoCjP0QAvD_BwE
- Audience: developers and technical teams
- Product surface: marketing site

## Style Foundations
- Visual style: structured, accessible, implementation-first
- Main font style: `font.family.primary=Figtree`, `font.family.stack=Figtree, Arial, sans-serif`, `font.size.base=16px`, `font.weight.base=400`, `font.lineHeight.base=20.8px`
- Typography scale: `font.size.xs=14px`, `font.size.sm=16px`, `font.size.md=18px`, `font.size.lg=20px`, `font.size.xl=32px`, `font.size.2xl=48px`, `font.size.3xl=64px`, `font.size.4xl=96px`
- Color palette: `color.text.primary=#1a1a1a`, `color.text.secondary=#ffffeb`, `color.text.tertiary=#222222`, `color.text.inverse=#333333`, `color.surface.base=#000000`, `color.surface.muted=#f0d7ff`
- Spacing scale: `space.1=4px`, `space.2=12px`, `space.3=12.4px`, `space.4=14px`, `space.5=16px`, `space.6=24px`, `space.7=40px`, `space.8=48px`
- Radius/shadow/motion tokens: `radius.xs=12px`, `radius.sm=16px`, `radius.md=40px`, `radius.lg=80px` | `motion.duration.instant=200ms`, `motion.duration.fast=300ms`

## Accessibility
- Target: WCAG 2.2 AA
- Keyboard-first interactions required.
- Focus-visible rules required.
- Contrast constraints required.

## Writing Tone
concise, confident, implementation-focused

## Rules: Do
- Use semantic tokens, not raw hex values in component guidance.
- Every component must define required states: default, hover, focus-visible, active, disabled, loading, error.
- Responsive behavior and edge-case handling should be specified for every component family.
- Accessibility acceptance criteria must be testable in implementation.

## Rules: Don't
- Do not allow low-contrast text or hidden focus indicators.
- Do not introduce one-off spacing or typography exceptions.
- Do not use ambiguous labels or non-descriptive actions.

## Guideline Authoring Workflow
1. Restate design intent in one sentence.
2. Define foundations and tokens.
3. Define component anatomy, variants, and interactions.
4. Add accessibility acceptance criteria.
5. Add anti-patterns and migration notes.
6. End with QA checklist.

## Required Output Structure
- Context and goals
- Design tokens and foundations
- Component-level rules (anatomy, variants, states, responsive behavior)
- Accessibility requirements and testable acceptance criteria
- Content and tone standards with examples
- Anti-patterns and prohibited implementations
- QA checklist

## Component Rule Expectations
- Include keyboard, pointer, and touch behavior.
- Include spacing and typography token requirements.
- Include long-content, overflow, and empty-state handling.

## Quality Gates
- Every non-negotiable rule must use "must".
- Every recommendation should use "should".
- Every accessibility rule must be testable in implementation.
- Prefer system consistency over local visual exceptions.

<!-- TYPEUI_SH_MANAGED_END -->
