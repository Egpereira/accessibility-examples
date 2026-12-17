# Contributing

How work is proposed, built and merged in this repo. New examples are welcome: start with an issue (see [Adding an example](#adding-an-example)).

## Setup

Use the Node version in [.nvmrc](.nvmrc) and the pnpm version in `package.json` (`packageManager`). `pnpm install` also installs the [git hooks](#git-hooks). The scripts are listed in the [README](README.md#commands).

## Issues

Every piece of work starts as a [GitHub issue](https://github.com/Egpereira/accessibility-examples/issues). To propose an example, use the **New example** issue form. Other issues have:

1. **Title**: an imperative phrase saying what will exist when it is done ("Add a light / dark / system theme switcher").
2. **Summary**: one or two sentences on what and why.
3. **Acceptance criteria**: a `## Acceptance criteria` checklist (`- [ ]`). Each item is checkable by looking at the result.
4. **References** (optional): a `## References` list of docs, issues it depends on, or external links.
5. **A label**: `feat`, `chore`, `ci`, `design`, `content`, `documentation`, `bug` or `question`. `accessibility` is added alongside when the work removes a barrier.
6. **A milestone**, or none for the backlog.

## Branches

- `main` is what is deployed. It only changes through pull requests.
- Branches start from `main` and are named `<type>/<issue-number>-<short-slug>`, using the commit types below (for example `feat/10-theme-switcher`). Without an issue, the number is left out (`docs/fix-typo`). `gh issue develop <number> --name <branch>` creates the branch and links it to the issue.
- Your own branches may be force-pushed; `main` may not.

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
- **Merging**: with a **merge commit**, never a squash. Squashing would rewrite the commits listed in `.git-blame-ignore-revs` and merge separate changes into one.

## Adding an example

1. **Propose it** with the **New example** issue form: what it teaches, the WCAG success criteria involved, and whether it has an inaccessible counterpart.
2. **Write the page** in `src/pages/`, using the layout in `src/layouts/Layout.astro`. Group element-level examples under `src/pages/elements/`.
3. **Add the Portuguese version** at the same path under `src/pages/pt-br/`. The language switcher links to it once it exists; until then it falls back to the Portuguese home page.
4. **List it** on both home pages (`src/pages/index.astro` and `src/pages/pt-br/index.astro`).
5. **Mark what is broken on purpose.** An intentionally inaccessible example will fail Biome's accessibility rules. Put a suppression comment on the line before each such element, naming the rule and the reason:

   ```astro
   {/* biome-ignore lint/a11y/useAltText: intentional: shows an image with no alt attribute */}
   <img src="/cat.jpg" />
   ```

   Use `{/* */}`, not `<!-- -->`: Astro leaves HTML comments in the published page. Everything that isn't broken on purpose must pass the rules as they are.
6. **Check it** with a keyboard and a screen reader, in light and dark mode, before opening the PR.

## Keeping docs current

Docs change in the same PR as the behaviour they describe:

| When a change affects…                                         | Update                                     |
| -------------------------------------------------------------- | ------------------------------------------ |
| what the project is, or how to install, run or test it         | [README.md](README.md)                     |
| issues, branches, commits, PRs, hooks or how to add an example | this file, and the templates in `.github/` |
| what agents need to know                                       | [AGENTS.md](AGENTS.md)                     |

Docs point to the config instead of copying it: name the script or file rather than repeating its contents.
