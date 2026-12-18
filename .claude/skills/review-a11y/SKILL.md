---
name: review-a11y
description: Review a changed page of this site for accessibility barriers before it ships: semantics, names, keyboard, contrast, reflow and language. Use before opening a PR that changes a page, or when asked to review or audit a page's accessibility.
---

# Review a page's accessibility

Automated checks find about a third of barriers, so this review is the manual pass beside `pnpm test:e2e`. It reports; it changes nothing until the user decides.

## 1. Scope

List the pages the change touches: `git diff --name-only origin/main...HEAD` plus uncommitted files, mapping each changed component, dictionary or style to the pages that use it. For each page, collect what is **broken on purpose**: elements after a `biome-ignore lint/a11y` comment, sections listed in its `<BrokenOnPurpose>`, and its entry in `e2e/axe.spec.ts`. Those barriers are the lesson: leave them out of the findings, and report only when one is no longer broken or is marked inconsistently. Done when every page in scope has its broken-on-purpose list.

## 2. Inspect

Build and serve the site (`pnpm build && pnpm preview`), then go through every page in scope in both languages, driving it with Playwright from a script in the scratchpad where reading the source can't settle a check. Apply every check below to every page.

- **Semantics**: one `<main>`; one `h1`, with headings that don't skip levels; lists, tables, buttons and links used for what they are (a link goes somewhere, a button does something); landmarks named when there are two of a kind.
- **Names**: every control, image and icon button has an accessible name that says what it is or does; a visible label's text is part of the name (2.5.3); decorative images and icons are hidden from assistive technology.
- **Keyboard**: Tab reaches every control in reading order, nothing traps focus, every focused element shows the site's focus ring (`focus-ring`), and custom widgets answer the keys their role expects.
- **Contrast**, in light and dark: text at least 4.5:1 (3:1 when large), and focus rings, borders of controls and meaningful icons at least 3:1 against what's next to them.
- **Reflow and motion**: no horizontal scrolling at 320px wide or at 200% text zoom; nothing animates for a reader who prefers reduced motion.
- **Language**: `<html lang>` matches the page's language; both dictionaries say the same thing; Portuguese pages hold no English left untranslated; titles, headings and labels in sentence case.

Done when every check has been applied to every page in scope, in both languages and both themes.

## 3. Report

One finding per barrier: the page, the element (selector or visible text), the WCAG success criterion, who it affects, and the fix. Group by page, most severe first. With no findings, say which pages and checks were covered.
