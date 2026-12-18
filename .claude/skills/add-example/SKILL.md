---
name: add-example
description: Add a new example page to this site, in both languages, with its test steps, WCAG criteria and axe expectations. Use when asked to add, build or scaffold an example.
---

# Add an example

How an example is built is in **Adding an example** in [CONTRIBUTING.md](../../../CONTRIBUTING.md): read the whole section first. This skill orders the work and says when each part is done.

1. **Start from its issue**, a **New example** issue (create one with the `create-issue` skill if there is none), then a branch with the `create-branch` skill. From the issue take what it teaches, the WCAG criteria, and which versions it shows (accessible, inaccessible, or both). Done when you can name every section the page will have.
2. **Write the dictionary** at `src/i18n/pages/<path>.ts`, modelled on `src/i18n/pages/elements/link.ts`: `title`, `description`, an intro, each section's text, and `howToTest` with one step for the keyboard, one for a screen reader and one for tools, each naming what to notice on this page. Write the Portuguese dictionary too, unless the user asked for English only. Done when `pnpm typecheck` passes, which proves both languages have every key.
3. **Write the page** at `src/pages/[...locale]/<path>.astro`, modelled on `src/pages/[...locale]/elements/link.astro`: `localeStaticPaths`, `translate`, `availableIn`, `ExampleSection` per section, `HowToTest` and `WcagCriteria` at the end. Done when `pnpm build` passes and the page renders at both URLs.
4. **Mark what is broken on purpose**, when any of it is: a `{/* biome-ignore lint/a11y/<rule>: intentional: <reason> */}` before each broken element, `<BrokenOnPurpose>` after the intro when the page mixes broken and accessible sections, and a comment on any dictionary string that carries a broken element. Done when `pnpm lint` passes and every remaining warning is a barrier the page teaches.
5. **List it** in `src/examples.ts` under its topic, with `criteria` (add missing ones to `src/wcag.ts`, named in both languages) and `brokenOnPurpose`. Add a row for it to the **Examples** table in [README.md](../../../README.md), in the same order.
6. **Record its axe results**: run `pnpm test:e2e`. An accessible example must have no violations. An inaccessible one gets an entry in `e2e/axe.spec.ts` listing, for each theme, exactly the rules it teaches and how many elements break each; a violation it doesn't teach is a bug to fix, not one to list. Done when `pnpm test:e2e` passes.
7. **Test its logic**, when it has any: a unit test beside a component, or in `src/test/page-scripts.test.ts` for a page script, querying by role and name and using the keyboard. A broken version's tests assert its barriers.
8. **Review it** with the `review-a11y` skill, then compare it in light and dark, at 320px and on desktop.

Done when every step's check passes; then follow AGENTS.md to hand the change over.
