# Working in this repo

A site of accessibility examples used in mentorships. Some examples are inaccessible on purpose.

- **Workflow**: issues, branches, commits and PRs follow [CONTRIBUTING.md](CONTRIBUTING.md), through the skills [create-issue](.claude/skills/create-issue/SKILL.md), [create-branch](.claude/skills/create-branch/SKILL.md), [commit](.claude/skills/commit/SKILL.md) and [create-pr](.claude/skills/create-pr/SKILL.md). Leave finished changes uncommitted so the user can review the diff, then ask once whether to ship them or add more. That one ok covers committing, pushing, opening the PR and merging it once its checks pass; a failing check stops there and is reported. Releases go through `/release` ([.claude/skills/release](.claude/skills/release/SKILL.md)), which approves its own steps.
- **Examples**: a new example is built with [add-example](.claude/skills/add-example/SKILL.md), and a changed page is reviewed with [review-a11y](.claude/skills/review-a11y/SKILL.md) before it ships.
- **Intentionally inaccessible examples**: never fix them. Each broken element carries a `{/* biome-ignore lint/a11y/<rule>: <reason> */}` on the line before it; keep those comments in step with the example. Their unit tests and their entry in `e2e/axe.spec.ts` assert what is broken, so a fix fails them.
- **Both languages**: each page is one template in `src/pages/[...locale]/`, with its text in `src/i18n/pages/` (see **Adding an example** in CONTRIBUTING.md). When a page has a Portuguese dictionary, a change to its text is made in both languages.
- **Comments**: only explain a _why_ the code can't show. Don't restate the code or mention how the repo used to be.
- **Checks**: `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build` must pass, and `pnpm test:e2e` when a page changes. For visual changes, compare the pages in light and dark mode before and after.
- **Docs**: update the docs a change affects in the same PR, using the table in CONTRIBUTING.md's **Keeping docs current** section.
