---
name: commit
description: Commit changes in this repo following its Conventional Commits and one-commit-per-change rules. Use when committing, amending, or tidying a branch's commits before a PR.
---

# Commit

The message format and the one-commit-per-change rule are in **Commits** in [CONTRIBUTING.md](../../../CONTRIBUTING.md); this skill adds the steps.

Commit once the user has approved shipping the change (see AGENTS.md): finished work stays uncommitted until then, so they can review the diff.

1. **Check the branch**: a work branch, never `main` or `production`. On one of those, create a branch with the `create-branch` skill first.
2. **New commit or reshape?** Read `git log --oneline origin/main..HEAD`.
   - Nothing yet, or the change could be reverted on its own → a new commit.
   - The change belongs to a commit already there (a fix, a review change, more of the same) → `git commit --amend` for the latest, or `git commit --fixup <sha>` then `GIT_SEQUENCE_EDITOR=: git rebase -i --autosquash origin/main` for an earlier one.
3. **Stage only this change's files** and read `git diff --staged`.
4. **Write the message**: `<type>(<optional scope>): <summary>`. Take the type from the branch name; `style` only for a formatting-only commit, which also goes in `.git-blame-ignore-revs`. Add a body only when the _why_ doesn't fit the summary.
5. **Let the hooks run.** When one fails, fix the cause and commit again.
6. **After reshaping a pushed branch**, push with `git push --force-with-lease`.

Done when `git log --oneline origin/main..HEAD` shows one commit per independently revertable change, each in the format.
