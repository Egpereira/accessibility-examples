# Contributing

How work is proposed, built and merged in this repo. New examples are welcome: start with an issue (see [Adding an example](#adding-an-example)).

## Setup

Use the Node version in [.nvmrc](.nvmrc) and the pnpm version in `package.json` (`packageManager`). `pnpm install` also installs the [git hooks](#git-hooks). The scripts are listed in the [README](README.md#setup).

## Issues

Every piece of work starts as a [GitHub issue](https://github.com/Egpereira/accessibility-examples/issues). To propose an example, use the **New example** issue form. Other issues have:

1. **Title**: an imperative phrase saying what will exist when it is done ("Add a light / dark / system theme switcher").
2. **Summary**: one or two sentences on what and why.
3. **Acceptance criteria**: a `## Acceptance criteria` checklist (`- [ ]`). Each item is checkable by looking at the result.
4. **References** (optional): a `## References` list of docs, issues it depends on, or external links.
5. **A label**: `feat`, `chore`, `ci`, `design`, `content`, `documentation`, `bug` or `question`. `accessibility` is added alongside when the work removes a barrier.
6. **A milestone**, or none for the backlog.

## Branches

- `main` is where changes collect, and `production` is the live site. Both only change through pull requests, and `production` only through releases (see [Releases](#releases)).
- Branches start from `main` and are named `<type>/<issue-number>-<short-slug>`, using the commit types below (for example `feat/10-theme-switcher`). Without an issue, the number is left out (`docs/fix-typo`). `gh issue develop <number> --name <branch>` creates the branch and links it to the issue.
- Your own branches may be force-pushed; `main` and `production` may not.

## Commits

Commits follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<optional scope>): <summary>
```

- **type**: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore` or `revert`.
- **summary**: a short imperative phrase in lower case that says what was done, with no trailing period. The whole first line is at most 72 characters.
- **body**: usually none. At most a few lines on _why_, when the summary can't carry it. Details belong in the PR.

```
feat(examples): add a skip link example
fix(header): link untranslated pages to the home page
docs: explain how to add an example
```

Commit messages, code and comments are in English. Portuguese appears only in the pt-BR page content.

### One commit per change

A PR normally holds **one commit**. It holds more only when it contains changes that would make sense to revert separately, such as a formatting-only commit next to the change that needed it. Work in progress and review fixes are folded in before merging:

- To change the latest commit: `git commit --amend`.
- To change an earlier one: `git commit --fixup <sha>`, then `git rebase -i --autosquash origin/main`.
- Then `git push --force-with-lease`.

### Formatting-only commits

A commit that only reformats code is listed in [.git-blame-ignore-revs](.git-blame-ignore-revs), so `git blame` points at the change that mattered. GitHub reads the file on its own; locally, run `git config blame.ignoreRevsFile .git-blame-ignore-revs` once.

### Git hooks

`pnpm install` installs the hooks in [lefthook.yml](lefthook.yml):

- **pre-commit**: formats and lints the staged files with Biome, and stages the fixes.
- **commit-msg**: checks the message against the format above ([commitlint.config.mjs](commitlint.config.mjs)).
- **pre-push**: runs `pnpm lint`, `pnpm typecheck` and the unit tests.

If a hook fails, fix the cause and try again rather than skipping it.

## Pull requests

- **Base**: `main`.
- **Title**: in commit format. For a single-commit PR, it is that commit's first line.
- **Body**: follows the [pull request template](.github/pull_request_template.md): what and why, the issues it closes (`- Closes #n`), how it was tested, screenshots in light and dark for visual changes, and which docs it updated.
- **Metadata**: the same label and milestone as its issue.
- **Checks**: [CI](.github/workflows/ci.yml) runs the hooks' checks again, since hooks can be skipped, then the build, `pnpm test:e2e` and an offline check of the links between the Markdown docs. A PR merges only once it passes. When the browser tests fail, the run keeps the Playwright report as an artifact.
- **Preview**: Netlify builds each PR with the settings in [netlify.toml](netlify.toml) and links the deploy preview in the PR's checks. Check visual changes there too, in light and dark mode.
- **Merging**: with a **merge commit**, never a squash. Squashing would rewrite the commits listed in `.git-blame-ignore-revs` and merge separate changes into one.

## Releases

Merging into `main` doesn't change the live site: it updates the staging site at [main--accessibility-examples.netlify.app](https://main--accessibility-examples.netlify.app). A release ships everything on `main` at once:

1. Check the staging site, in light and dark mode.
2. Open a PR from `main` into `production` titled `chore: release <version>`, where the version is the date (`2026.12.17`; add `.2` for a second release that day). CI runs on it as on any PR.
3. Merge it with a merge commit. Netlify then publishes `production`.
4. Tag it and list what shipped: `gh release create <version> --target production --generate-notes`.

A fix that can't wait follows the same path: a PR into `main`, then a release. In Claude Code, `/release` runs these steps, after checking there is something to release.

## Adding an example

1. **Propose it** with the **New example** issue form: what it teaches, the WCAG success criteria involved, and whether it has an inaccessible counterpart.
2. **Write its text** in `src/i18n/pages/`, at the page's path (`elements/link.ts` for `elements/link.astro`). The file exports one dictionary per language, typed so a key missing from one language is a type error:

   ```ts
   const en = { title: 'Links', intro: 'Links take users to <code>other pages</code>.' }
   const ptBr: typeof en = { title: 'Links', intro: 'Links levam a <code>outras páginas</code>.' }

   export const linkStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
   ```

   Titles, headings and labels use sentence case in both languages ("Accessible names and descriptions", "Nomes e descrições acessíveis"). Proper nouns and code keep their own spelling: "HTML", "React Context", "aria-label attribute".

   An example can start in English only (`{ en }`). It is then built only at its English URL, and the language switcher sends Portuguese readers to the Portuguese home page. Text shared by every page, such as the header's, is in `src/i18n/ui.ts`.
3. **Write the page** in `src/pages/[...locale]/`, with element-level examples under `elements/`. One template serves every language: `/elements/link/` and `/pt-br/elements/link/`.

   ```astro
   export const getStaticPaths = () => localeStaticPaths(linkStrings)
   const t = translate(linkStrings, Astro.props.locale)
   ```

   Pass `availableIn={availableLocales(linkStrings)}` to the layout, and render a string that contains markup with `<RichText html={t.intro} />`.

   Build the page from the components in `src/components/`: `ExampleSection` for each bordered section, `Disclosure` for a collapsible block, and `TextLink` for a link outside an example. `src/styles/reset.css` gives the `<main>` element the width and padding every page shares, and sets the type scale: body text and `h1` to `h4` get their size there, so don't give them size classes. Use `text-lead` for a page's intro paragraph, and `text-h1` to `text-h3` only to make something that isn't a heading look like one. The fonts, Atkinson Hyperlegible Next and Mono, are set up in `astro.config.mjs`. Icons come from [Lucide](https://lucide.dev): `@lucide/astro` in `.astro` files and `lucide-react` in React components. Every focusable element gets the site's focus ring (the `focus-ring` utility in `src/styles/reset.css`). Only an example about focus sets its own, and transitions are turned off for readers who prefer reduced motion.

   Write dark styles with Tailwind's `dark:` variant, or `@variant dark` inside a `<style>` block, never with a `prefers-color-scheme` media query: the variant follows the theme chosen in the header, and the media query would ignore it.

   An example with its own logic, such as a React component, gets a unit test beside it (`star-rating.test.tsx` next to `star-rating.tsx`). Query it the way assistive technology finds it, by role and accessible name, and use it with the keyboard as well as the mouse. A page's `<script>` is tested in `src/test/page-scripts.test.ts`, where `loadPage` renders the page and runs its scripts in jsdom.
4. **List it** in `src/examples.ts`. The home page groups the examples by `topic`, in the order the mentorship covers them, and takes each one's title from its dictionary's `title`. Also give it the WCAG success criteria it teaches (`criteria`, from `src/wcag.ts`: add a criterion there, with its name in each language, if it's missing), and set `brokenOnPurpose` when any part of it is inaccessible on purpose.

   End the page with `<HowToTest locale={locale} steps={t.howToTest} />` and `<WcagCriteria locale={locale} />`. `howToTest` in the page's dictionary holds one step each for the keyboard, a screen reader and tools (axe DevTools, Lighthouse, HeadingsMap, Accessibility Insights), specific to what the page shows. `WcagCriteria` lists the example's criteria under "Related WCAG success criteria", linked to W3C's Understanding pages.
5. **Mark what is broken on purpose.** An intentionally inaccessible example will fail Biome's accessibility rules. Put a suppression comment on the line before each such element, naming the rule and the reason:

   ```astro
   {/* biome-ignore lint/a11y/useAltText: intentional: shows an image with no alt attribute */}
   <img src="/cat.jpg" />
   ```

   Use `{/* */}`, not `<!-- -->`: Astro leaves HTML comments in the published page. Everything that isn't broken on purpose must pass the rules as they are.

   Biome doesn't check markup inside dictionary strings. Keep broken elements in the page where you can; when one has to sit inside a sentence, such as a vague link, say in a comment on that string that it is broken on purpose.

   On a page that mixes broken and accessible examples, put `<BrokenOnPurpose>` right after the intro, listing the broken sections by their heading id, so readers know which ones not to copy.

   When the broken example has tests, they assert the barriers it teaches, such as no keyboard access or no accessible name (see `InaccessibleStarRating` in `src/components/star-rating.test.tsx`). Fixing it by mistake then fails a test.

   `pnpm test:e2e` runs [axe](https://github.com/dequelabs/axe-core) on every page, in both languages and both themes. A page passes only with exactly the violations listed for it in `e2e/axe.spec.ts`, by rule and number of elements. Add the barriers a new inaccessible example teaches there; an accessible example needs no entry, because it must have none.
6. **Check it** with a keyboard and a screen reader, in light and dark mode (the header's theme toggle changes it without changing your system setting), and run `pnpm test:e2e`, before opening the PR. Keyboard flows that cross pages, such as switching language or theme, are tested in `e2e/keyboard.spec.ts`.

### Why dictionaries, and not one file per language

In these pages, the example markup is the content, with sentences between the examples. One file per language, such as MDX, would copy that markup into every language, and the copies drift apart. With dictionaries the markup exists once. A sentence keeps its inline markup (`<code>`, `<kbd>`, a link) in a single string, so a translation can move words around it. Code samples are built from dictionary strings in the page's frontmatter, so the text inside them can be translated too (see `elements/headings.astro`).

`RichText` renders its string without escaping it, so it only takes strings from the dictionaries.

## Dependency updates

[Renovate](https://docs.renovatebot.com) keeps dependencies current, configured in [renovate.json](renovate.json):

- It opens PRs into `main` once a week, early on Monday (São Paulo time), and lists everything pending in a **Dependency Dashboard** issue.
- Related packages arrive together (Astro, React, Tailwind, Lucide, lint and hooks, the two kinds of tests, GitHub Actions), and the lockfile is refreshed weekly.
- A new version is only proposed once it has been published for 3 days, which gives the ecosystem time to catch a compromised release.
- Minor, patch and digest updates merge on their own, with a merge commit, once CI passes. Major updates, including a new Node version in `.nvmrc`, wait for review.
- GitHub Actions are pinned to commit SHAs, and Renovate updates the SHA and the version comment beside it together.

## View analytics

[GoatCounter](https://www.goatcounter.com) counts page views, to see which examples get used. It was chosen over Cloudflare Web Analytics because it is open source, needs no Cloudflare account, and counts each path exactly. Portuguese pages live under `/pt-br/`, so the counts per path are also counts per language. It sets no cookies and stores no personal data, so the site needs no consent banner. The README lists what it collects.

The layout (`src/layouts/Layout.astro`) adds the script only when Netlify builds production (`CONTEXT=production`), which is the `production` branch. Staging, deploy previews and local builds have no analytics code, so they count nothing. The script loads with `async` and draws nothing on the page.

## Keeping docs current

Docs change in the same PR as the behaviour they describe:

| When a change affects…                                             | Update                                          |
| ------------------------------------------------------------------ | ----------------------------------------------- |
| what the project is, or how to install, run or test it             | [README.md](README.md)                          |
| the examples, or what one teaches                                  | [README.md](README.md) (Examples)               |
| issues, branches, commits, PRs, hooks, CI or how to add an example | this file, and the templates in `.github/`      |
| how dependencies are updated                                       | this file (Dependency updates), `renovate.json` |
| what view analytics collect, or the tool                           | this file (View analytics), README.md (Privacy) |
| how releases are made, or which branch is live                     | this file (Releases), README.md, `netlify.toml` |
| what agents need to know                                           | [AGENTS.md](AGENTS.md)                          |

Docs point to the config instead of copying it: name the script or file rather than repeating its contents.
