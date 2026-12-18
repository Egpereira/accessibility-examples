---
name: create-pr
description: Ship a finished change in this repo: open its pull request into main and merge it once checks pass. Use when the user approves shipping, or asks to open, update or merge a PR.
---

# Ship a pull request

PR title, body, metadata, checks and merge method are in **Pull requests** in [CONTRIBUTING.md](../../../CONTRIBUTING.md); this skill adds the steps. The user's one approval to ship covers every step below, merging included (see AGENTS.md).

1. **Run the checks** from AGENTS.md. For a change to a page, also run the `review-a11y` skill. Done when every check passes.
2. **Check the docs**: go through the table in **Keeping docs current** against `git diff --name-only origin/main...HEAD` plus uncommitted files. Done when each row is updated or clearly unaffected.
3. **Commit** with the `commit` skill, then bring the branch up to date: `git fetch origin && git rebase origin/main`.
4. **Push**: `git push --force-with-lease -u origin HEAD`. The pre-push hook runs lint, typecheck and unit tests; when it fails, fix the cause, amend, push again.
5. **Write the body** from [.github/pull_request_template.md](../../../.github/pull_request_template.md) into a file in the scratchpad: what and why, `- Closes #<n>`, how it was tested (commands, and what was compared by hand in light and dark), and the **Docs** line from step 2.
6. **Open it** with the issue's label and milestone (`gh issue view <n> --json labels,milestone`): `gh pr create --base main --title "<the commit's first line>" --body-file … --label … --milestone "…"`.
7. **Wait for the checks**: `gh pr checks <n> --watch`. GitHub doesn't block a merge on a red check, so this step does: when one fails, stop and report it with its output.
8. **Merge** with a merge commit, never a squash: `gh pr merge <n> --merge --delete-branch`. Then `git switch main && git pull --ff-only`.

Finish with the PR URL and a line saying the change is on the staging site until the next `/release`.
