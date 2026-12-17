# Working in this repo

A site of accessibility examples used in mentorships. Some examples are inaccessible on purpose.

- **Workflow**: issues, branches, commits and PRs follow [CONTRIBUTING.md](CONTRIBUTING.md). Leave changes uncommitted for the user to review; commit, push or open a PR only when asked, and ask for each step separately.
- **Intentionally inaccessible examples**: never fix them. Each broken element carries a `{/* biome-ignore lint/a11y/<rule>: <reason> */}` on the line before it; keep those comments in step with the example.
- **Both languages**: an example exists in English (`src/pages/`) and Portuguese (`src/pages/pt-br/`). A change to one page's structure or content is made in both.
- **Comments**: only explain a _why_ the code can't show. Don't restate the code or mention how the repo used to be.
- **Checks**: `pnpm lint`, `pnpm typecheck` and `pnpm build` must pass. For visual changes, compare the pages in light and dark mode before and after.
- **Docs**: update the docs a change affects in the same PR, using the table in CONTRIBUTING.md's **Keeping docs current** section.
